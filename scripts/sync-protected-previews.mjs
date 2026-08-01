import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const publicRoot = path.join(repositoryRoot, "public")
const storefrontPublic = path.join(repositoryRoot, "vzor", "silver-main", "public")
const allowedRoots = ["artworks", "collections"]
let copied = 0

async function copyTree(sourceDirectory, targetDirectory) {
  for (const entry of await fs.readdir(sourceDirectory, { withFileTypes: true })) {
    const source = path.join(sourceDirectory, entry.name)
    const target = path.join(targetDirectory, entry.name)
    if (entry.isDirectory()) {
      if (/^SALE_MASTERS$/i.test(entry.name)) throw new Error(`Refusing to copy private directory: ${source}`)
      await fs.mkdir(target, { recursive: true })
      await copyTree(source, target)
      continue
    }

    const relative = path.relative(publicRoot, source).replaceAll("\\", "/")
    if (/SALE_MASTERS|_SALE_MASTER_/i.test(relative) || /\.(png|tiff?)$/i.test(entry.name)) {
      throw new Error(`Refusing to copy master-like artwork asset: ${relative}`)
    }
    if (!/\.(webp|jpe?g|json)$/i.test(entry.name)) continue

    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.copyFile(source, target)
    copied += 1
  }
}

for (const directory of allowedRoots) {
  const source = path.join(publicRoot, directory)
  try {
    await fs.access(source)
  } catch {
    continue
  }
  await copyTree(source, path.join(storefrontPublic, directory))
}

console.log(`Synchronized ${copied} protected preview/record files to vzor/silver-main/public.`)
