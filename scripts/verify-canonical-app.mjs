import { access, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repositoryRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const canonicalRelative = "vzor/silver-main"
const canonicalRoot = path.join(repositoryRoot, ...canonicalRelative.split("/"))

const readJson = async (file) => JSON.parse(await readFile(file, "utf8"))
const rootPackage = await readJson(path.join(repositoryRoot, "package.json"))
const storefrontPackage = await readJson(path.join(canonicalRoot, "package.json"))
const registry = await readJson(path.join(canonicalRoot, "content", "release-registry.json"))
const vercelConfig = await readJson(path.join(repositoryRoot, "vercel.json"))

const requiredRootScripts = ["dev", "build", "start"]
for (const script of requiredRootScripts) {
  const command = rootPackage.scripts?.[script] ?? ""
  if (!command.includes("npm run verify:canonical") || !command.includes("--workspace kozak-synth-storefront")) {
    throw new Error(`Root script ${script} does not enforce the canonical storefront.`)
  }
}

if (!rootPackage.workspaces?.includes(canonicalRelative)) {
  throw new Error(`Root workspaces do not include the canonical storefront at ${canonicalRelative}.`)
}

if (vercelConfig.outputDirectory !== `${canonicalRelative}/.next`) {
  throw new Error("Vercel output directory does not point to the canonical storefront build.")
}

if (storefrontPackage.name !== "kozak-synth-storefront") {
  throw new Error("Canonical storefront package name is not kozak-synth-storefront.")
}

if (!storefrontPackage.dependencies?.["@once-ui-system/core"]) {
  throw new Error("Canonical storefront is missing @once-ui-system/core.")
}

if (registry.canonicalApp !== canonicalRelative) {
  throw new Error(`Release registry points to ${registry.canonicalApp}, expected ${canonicalRelative}.`)
}

await access(path.join(canonicalRoot, "app", "page.tsx"))
await access(path.join(canonicalRoot, "lib", "synth-artworks.ts"))

console.log(`Canonical application verified: ${canonicalRelative}`)
console.log(`Vercel output verified: ${vercelConfig.outputDirectory}`)
