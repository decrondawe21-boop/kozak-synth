import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDirectory = process.argv[2];

if (!sourceDirectory) {
  throw new Error("Usage: node scripts/prepare-relics-previews.mjs <source-directory>");
}

const targetDirectory = path.join(
  projectRoot,
  "private",
  "preview-sources",
  "artworks",
  "relics-of-return",
);

const works = [
  ["Znovuzrozené-mechanické-srdce.png", "heart-repair"],
  ["Kompas-znovunalezeného-směru.png", "compass-direction"],
  ["Opravený-klíč-k-novým-cestám.png", "key-access"],
  ["Mechanická-lucerrna-naděje.png", "lantern-hope"],
  ["Obnovené-mechanické-hodiny.png", "clock-time"],
  ["Mechanické-semínko-nového-začátku.png", "seed-beginning"],
];

await fs.mkdir(targetDirectory, { recursive: true });

for (const [sourceName, slug] of works) {
  const source = path.resolve(sourceDirectory, sourceName);
  const target = path.join(targetDirectory, `${slug}.webp`);

  await fs.access(source);
  const foreground = await sharp(source)
    .rotate()
    .toColourspace("srgb")
    .resize(1000, 1250, { fit: "inside" })
    .png()
    .toBuffer();
  const metadata = await sharp(foreground).metadata();
  if (!metadata.width || !metadata.height) throw new Error(`Missing dimensions: ${source}`);
  const sampleSize = Math.min(50, metadata.width, metadata.height);
  const cornerRegions = [
    { left: 0, top: 0, width: sampleSize, height: sampleSize },
    { left: metadata.width - sampleSize, top: 0, width: sampleSize, height: sampleSize },
    { left: 0, top: metadata.height - sampleSize, width: sampleSize, height: sampleSize },
    { left: metadata.width - sampleSize, top: metadata.height - sampleSize, width: sampleSize, height: sampleSize },
  ];
  const cornerMeans = await Promise.all(cornerRegions.map(async (region) => {
    const stats = await sharp(foreground).extract(region).stats();
    return stats.channels.slice(0, 3).map((channel) => channel.mean);
  }));
  const [r, g, b] = [0, 1, 2].map((channel) => Math.round(
    cornerMeans.reduce((sum, mean) => sum + mean[channel], 0) / cornerMeans.length,
  ));

  await sharp({
    create: {
      width: 1000,
      height: 1250,
      channels: 3,
      background: { r, g, b },
    },
  })
    .composite([{
      input: foreground,
      left: Math.floor((1000 - metadata.width) / 2),
      top: Math.floor((1250 - metadata.height) / 2),
    }])
    .withMetadata({ icc: "srgb" })
    .webp({ quality: 92, effort: 6, smartSubsample: true })
    .toFile(target);

  console.log(`prepared: private/preview-sources/artworks/relics-of-return/${slug}.webp`);
}
