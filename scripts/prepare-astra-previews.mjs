import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDirectory = process.argv[2];

if (!sourceDirectory) {
  throw new Error("Usage: node scripts/prepare-astra-previews.mjs <source-directory>");
}

const targetDirectory = path.join(
  projectRoot,
  "private",
  "preview-sources",
  "collections",
  "astra-mythica",
  "WEB_PREVIEWS",
);

const works = [
  ["Nebeský-draK-pod-Srpkem-měsíce.png", "01_AWAKENING_MOON_DRAGON_WEB_PREVIEW_1600.jpg"],
  ["Hvězdná-velryba-na-cestě.png", "02_VOYAGE_STAR_WHALE_WEB_PREVIEW_1600.jpg"],
  ["Rytíř-prázdnoty-před-zatměním.png", "03_COURAGE_VOID_KNIGHT_WEB_PREVIEW_1600.jpg"],
  ["Astrální citadela_hvězdné-útočiště.png", "04_HAVEN_ASTRAL_CITADEL_WEB_PREVIEW_1600.jpg"],
  ["Kosmický-strom-stvoření.png", "05_CREATION_WORLD_TREE_WEB_PREVIEW_1600.jpg"],
  ["Poslední-brána-k-návratu.png", "06_RETURN_LAST_GATE_WEB_PREVIEW_1600.jpg"],
];

await fs.mkdir(targetDirectory, { recursive: true });

for (const [sourceName, previewName] of works) {
  const source = path.resolve(sourceDirectory, sourceName);
  const target = path.join(targetDirectory, previewName);
  await fs.access(source);

  const foreground = await sharp(source)
    .rotate()
    .toColourspace("srgb")
    .resize(1000, 1250, { fit: "inside" })
    .png()
    .toBuffer();
  const foregroundMetadata = await sharp(foreground).metadata();
  if (!foregroundMetadata.width || !foregroundMetadata.height) {
    throw new Error(`Missing dimensions: ${source}`);
  }

  const backdrop = await sharp(source)
    .rotate()
    .toColourspace("srgb")
    .resize(1000, 1250, { fit: "cover" })
    .blur(22)
    .modulate({ brightness: 0.58, saturation: 1.08 })
    .png()
    .toBuffer();

  await sharp(backdrop)
    .composite([{
      input: foreground,
      left: Math.floor((1000 - foregroundMetadata.width) / 2),
      top: Math.floor((1250 - foregroundMetadata.height) / 2),
    }])
    .withMetadata({ icc: "srgb" })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(target);

  console.log(`prepared: private/preview-sources/collections/astra-mythica/WEB_PREVIEWS/${previewName}`);
}
