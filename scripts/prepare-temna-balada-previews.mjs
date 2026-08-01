import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const sourceDirectory = process.argv[2]

if (!sourceDirectory) {
  throw new Error("Usage: node scripts/prepare-temna-balada-previews.mjs <source-directory>")
}

const targetDirectory = path.join(
  projectRoot,
  "private",
  "preview-sources",
  "artworks",
  "temna-balada",
)

const works = [
  ["BLUDIČKA-SVĚTLO-KTERÉ-LŽE.png", "bludicka-false-light"],
  ["BOSORKA-SRDCE-V-TRNÍ.png", "bosorka-thorn-heart"],
  ["MORANA-MORA-U-PRÁZDNÉ-POSTELE.png", "mora-empty-bed"],
  ["POLEDNICE-POLEDNÍ-PŘÍSAHA-V-ŽITNÉM-POLI.png", "polednice-noon-oath"],
  ["BÍLÁ-PANÍ-VĚČNÉ-ČEKÁNÍ.png", "bila-pani-eternal-waiting"],
  ["RUSALKA-NEVĚSTA-HLUBINY-ZA-MĚSÍČNÍHO-SVITU.png", "rusalka-bride-of-depths"],
]

await fs.mkdir(targetDirectory, { recursive: true })

for (const [sourceName, slug] of works) {
  const source = path.resolve(sourceDirectory, sourceName)
  const target = path.join(targetDirectory, `${slug}.webp`)
  await fs.access(source)

  await sharp(source)
    .rotate()
    .toColourspace("srgb")
    .resize(800, 1200, { fit: "inside", withoutEnlargement: true })
    .withMetadata({ icc: "srgb" })
    .webp({ quality: 90, effort: 6, smartSubsample: true })
    .toFile(target)

  console.log(`prepared: private/preview-sources/artworks/temna-balada/${slug}.webp`)
}
