import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = await readFile(join(root, "app", "icon.svg"))

const renderPng = async (size, target, options = {}) => {
  await mkdir(dirname(target), { recursive: true })
  return sharp(source)
    .resize(size, size, { fit: "contain", background: "#070809", ...options })
    .png({ compressionLevel: 9, palette: false })
    .toFile(target)
}

await Promise.all([
  renderPng(16, join(root, "public", "icons", "favicon-16x16.png")),
  renderPng(32, join(root, "public", "icons", "favicon-32x32.png")),
  renderPng(180, join(root, "app", "apple-icon.png")),
  renderPng(180, join(root, "public", "icons", "apple-touch-icon.png")),
  renderPng(192, join(root, "public", "icons", "icon-192.png")),
  renderPng(512, join(root, "public", "icons", "icon-512.png")),
  renderPng(512, join(root, "public", "icons", "icon-maskable-512.png"), {
    fit: "contain",
    background: "#070809",
  }),
])

const faviconPng = await sharp(source)
  .resize(32, 32, { fit: "contain", background: "#070809" })
  .png({ compressionLevel: 9, palette: false })
  .toBuffer()

const icoHeader = Buffer.alloc(6)
icoHeader.writeUInt16LE(0, 0)
icoHeader.writeUInt16LE(1, 2)
icoHeader.writeUInt16LE(1, 4)

const icoEntry = Buffer.alloc(16)
icoEntry.writeUInt8(32, 0)
icoEntry.writeUInt8(32, 1)
icoEntry.writeUInt16LE(1, 4)
icoEntry.writeUInt16LE(32, 6)
icoEntry.writeUInt32LE(faviconPng.length, 8)
icoEntry.writeUInt32LE(22, 12)

await writeFile(join(root, "app", "favicon.ico"), Buffer.concat([icoHeader, icoEntry, faviconPng]))

console.log("Generated KOZAK//SYNTH favicon and install icons.")
