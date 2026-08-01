import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const sourceRoot = path.join(process.cwd(), "private", "preview-sources");
const publicRoot = path.join(process.cwd(), "public");
const manifestPath = path.join(process.cwd(), ".preview-protection-manifest.json");
let manifest = {};
try {
  manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
} catch {
  manifest = {};
}

const hash = (buffer) => crypto.createHash("sha256").update(buffer).digest("hex");

async function findPreviewFiles(directory) {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findPreviewFiles(target));
    else if (/\.(webp|jpe?g)$/i.test(entry.name)) files.push(target);
  }
  return files;
}

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;",
  })[character]);
}

async function protect(source) {
  const relative = path.relative(sourceRoot, source).replaceAll("\\", "/");
  const output = path.join(publicRoot, relative);
  const sourceSha256 = hash(await fs.readFile(source));
  try {
    const outputSha256 = hash(await fs.readFile(output));
    const previous = manifest[relative];
    if (
      previous &&
      typeof previous === "object" &&
      previous.sourceSha256 === sourceSha256 &&
      previous.outputSha256 === outputSha256
    ) {
      console.log(`already protected: public/${relative}`);
      return;
    }
  } catch {
    // Missing output is generated below.
  }

  const input = sharp(source);
  const metadata = await input.metadata();
  const width = metadata.width;
  const height = metadata.height;
  if (!width || !height) throw new Error(`Missing dimensions: ${source}`);
  const extension = path.extname(source).toLowerCase();
  const label = `© KOZAK//SYNTH · PROTECTED PREVIEW · ${path.basename(source, extension).toUpperCase()}`;
  const fontSize = Math.max(16, Math.round(width / 42));
  const rows = Array.from({ length: 7 }, (_, index) => {
    const y = Math.round((height / 7) * index + height / 14);
    const x = index % 2 ? -Math.round(width * .12) : Math.round(width * .04);
    return `<text x="${x}" y="${y}" fill="rgba(244,241,234,.25)" font-family="monospace" font-size="${fontSize}" font-weight="600" letter-spacing="2" transform="rotate(-24 ${width / 2} ${height / 2})">${escapeXml(label)} · ${escapeXml(label)}</text>`;
  }).join("");
  const overlay = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${rows}<rect x="12" y="12" width="${width - 24}" height="${height - 24}" fill="none" stroke="rgba(244,241,234,.3)" stroke-width="2"/></svg>`);
  const temporary = `${output}.protected`;
  await fs.mkdir(path.dirname(output), { recursive: true });
  const protectedPreview = input.composite([{ input: overlay, blend: "over" }]);
  if (extension === ".webp") {
    await protectedPreview.webp({ quality: 82, effort: 5 }).toFile(temporary);
  } else {
    await protectedPreview.jpeg({ quality: 84, mozjpeg: true }).toFile(temporary);
  }
  try {
    await fs.unlink(output);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  await fs.rename(temporary, output);
  manifest[relative] = {
    sourceSha256,
    outputSha256: hash(await fs.readFile(output)),
  };
  console.log(`protected: public/${relative}`);
}

for (const source of await findPreviewFiles(sourceRoot)) await protect(source);
await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
