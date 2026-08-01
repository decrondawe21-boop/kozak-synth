import { access, readFile, readdir } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const publicRoot = path.join(root, "public")
const registry = JSON.parse(await readFile(path.join(root, "content", "release-registry.json"), "utf8"))

async function listFiles(directory) {
  const files = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await listFiles(target))
    else files.push(target)
  }
  return files
}

const publicFiles = await listFiles(publicRoot)
const publicRelative = publicFiles.map((file) => path.relative(publicRoot, file).replaceAll("\\", "/"))
const forbidden = publicRelative.filter((file) => (
  /(^|\/)SALE_MASTERS(\/|$)/i.test(file) ||
  /_SALE_MASTER_/i.test(file) ||
  (/^(artworks|collections)\//.test(file) && file.toLowerCase().endsWith(".png"))
))

if (forbidden.length) {
  throw new Error(`Private or master artwork found in public deployment:\n${forbidden.join("\n")}`)
}

const required = [...new Set(registry.collections.flatMap((collection) => [
  ...(collection.recordUrl ? [collection.recordUrl.replace(/^\//, "")] : []),
  ...collection.artworks.map((artwork) => artwork.preview.replace(/^\//, "")),
]))]

const missing = []
for (const file of required) {
  try {
    await access(path.join(publicRoot, file))
  } catch {
    missing.push(file)
  }
}

if (missing.length) {
  throw new Error(`Required protected artwork asset is missing:\n${missing.join("\n")}`)
}

console.log(`Verified protected artwork deployment: ${required.length} required files, no sale masters.`)
