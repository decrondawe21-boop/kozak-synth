import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const siteContent = readFileSync(join(root, "resources", "site-content.ts"), "utf8")
const adminContent = readFileSync(join(root, "resources", "admin-content.ts"), "utf8")
const projectCard = readFileSync(join(root, "components", "project-preview-card.tsx"), "utf8")

const requiredProjects = [
  "https://international.david-kozak.com",
  "https://studio.david-kozak.com",
  "https://firemni.dk-i.cz/",
  "https://imaginator.david-kozak.com",
  "https://new.david-kozak.com/",
  "https://silver.david-kozak.com/",
  "https://osobni.david-kozak.com/",
  "https://zivotopis.david-kozak.com/",
  "https://appka.david-kozak.com/",
  "https://repasmobile.david-kozak.com",
  "https://dk.david-kozak.com",
  "https://invent.dk-i.cz/",
  "https://fakturuj.dk-i.cz/",
  "https://kozak.dk-i.cz/",
  "https://roadmaps.dk-i.cz/",
  "https://aegis.d-international.eu",
]

const requiredProjectNames = [
  "Vyvoj - BEZA f | David Kozák International, s.r.o.",
  "Fakturuj / DK-I",
]

const requiredCategories = [
  "Hlavní web",
  "Kreativa a systémy",
  "Osobní a profilové weby",
  "Aplikace a technické projekty",
  "AI / bezpečnost",
]

const missingUrls = requiredProjects.filter((url) => !siteContent.includes(`url: "${url}"`))
const missingCategories = requiredCategories.filter((category) => !siteContent.includes(`category: "${category}"`))
const missingNames = requiredProjectNames.filter((name) => !siteContent.includes(`name: "${name}"`))
const missingAdminNames = requiredProjectNames.filter((name) => !adminContent.includes(`title: "${name}"`))

if (missingUrls.length > 0) {
  throw new Error(`Missing public project URLs: ${missingUrls.join(", ")}`)
}

if (missingCategories.length > 0) {
  throw new Error(`Missing public project categories: ${missingCategories.join(", ")}`)
}

if (missingNames.length > 0) {
  throw new Error(`Missing public project names: ${missingNames.join(", ")}`)
}

if (missingAdminNames.length > 0) {
  throw new Error(`Missing admin project names: ${missingAdminNames.join(", ")}`)
}

if (!projectCard.includes('target="_blank"') || !projectCard.includes('rel="noopener noreferrer"')) {
  throw new Error('Project links must open in a new tab with rel="noopener noreferrer"')
}

if (!siteContent.includes("api.microlink.io") || !siteContent.includes("screenshot=true")) {
  throw new Error("Project preview helper must use automatic screenshot previews")
}

if (!siteContent.includes('previewUrl: "https://firemni.dk-i.cz/banners/open-graph.png"')) {
  throw new Error("Company system must use its provided Open Graph preview image")
}

console.log(`Verified ${requiredProjects.length} public project links with secure preview cards.`)
