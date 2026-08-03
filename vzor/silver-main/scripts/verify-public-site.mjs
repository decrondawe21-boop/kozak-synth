import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const root = dirname(dirname(fileURLToPath(import.meta.url)))

const publicFiles = [
  "app/page.tsx",
  "app/projekty/page.tsx",
  "app/profil/page.tsx",
  "app/sluzby/page.tsx",
  "app/kontakt/page.tsx",
  "components/site-header.tsx",
  "components/site-footer.tsx",
  "resources/advertisements.ts",
  "resources/admin-content.ts",
  "resources/site-content.ts",
]

const forbiddenPublicPhrases = [
  "Každá karta otevírá",
  "automatický screenshot",
  "Přihlášení do správy",
  "Dashboard webu",
  "Admin panel",
  "Správa výběru",
  "Homepage ukazuje",
  "Krátké novinky patří",
  "Napojeno na editor",
  "Profilový teaser",
  "Rozcestník služeb",
  "Závěrečný CTA blok",
]

const violations = []

for (const file of publicFiles) {
  const content = readFileSync(join(root, file), "utf8")

  for (const phrase of forbiddenPublicPhrases) {
    if (content.includes(phrase)) {
      violations.push(`${file}: "${phrase}"`)
    }
  }
}

if (violations.length > 0) {
  throw new Error(`Public/template copy found:\n${violations.join("\n")}`)
}

const layout = readFileSync(join(root, "app", "layout.tsx"), "utf8")
const site = readFileSync(join(root, "lib", "site.ts"), "utf8")
const homePage = readFileSync(join(root, "app", "page.tsx"), "utf8")

const seoChecks = [
  [homePage.includes("export const metadata"), "Homepage must export page-level metadata"],
  [site.includes("siteKeywords"), "Site keywords must be centralized"],
  [site.includes("twitterCreator"), "Twitter creator metadata must be configured"],
  [site.includes("createJsonLd"), "Structured JSON-LD helper must exist"],
  [layout.includes('type="application/ld+json"'), "Root layout must render JSON-LD"],
  [layout.includes("appleWebApp"), "Root metadata must include mobile/apple web app metadata"],
  [layout.includes("formatDetection"), "Root metadata must include format detection metadata"],
  [layout.includes("other:"), "Root metadata must include additional meta tags"],
]

const failedSeoChecks = seoChecks.filter(([passed]) => !passed).map(([, message]) => message)

if (failedSeoChecks.length > 0) {
  throw new Error(`SEO metadata checks failed:\n${failedSeoChecks.join("\n")}`)
}

console.log("Verified public copy and SEO metadata.")
