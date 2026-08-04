import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const appRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const readSource = (...segments) => readFile(path.join(appRoot, ...segments), "utf8")
const failures = []
const requireCondition = (condition, message) => {
  if (!condition) failures.push(message)
}

const [layout, site, sitemap, robots, homePage, artworkPage, collectionsPage, checkoutPage, loginPage, dashboardPage, manifest, envExample, searchConsoleGuide] = await Promise.all([
  readSource("app", "layout.tsx"),
  readSource("lib", "site.ts"),
  readSource("app", "sitemap.ts"),
  readSource("app", "robots.ts"),
  readSource("app", "page.tsx"),
  readSource("app", "artwork", "[slug]", "page.tsx"),
  readSource("app", "collections", "page.tsx"),
  readSource("app", "checkout", "page.tsx"),
  readSource("app", "login", "page.tsx"),
  readSource("app", "dashboard", "page.tsx"),
  readSource("app", "manifest.ts"),
  readSource(".env.example"),
  readSource("docs", "GOOGLE_SEARCH_CONSOLE_CZ.md"),
])

const socialImage = await readFile(path.join(appRoot, "public", "brand", "kozak-synth-og.png"))
const socialImageHash = createHash("sha256").update(socialImage).digest("hex")
const pngSignature = socialImage.subarray(0, 8).toString("hex")
const width = socialImage.readUInt32BE(16)
const height = socialImage.readUInt32BE(20)

requireCondition(pngSignature === "89504e470d0a1a0a", "social image is not a valid PNG")
requireCondition(width === 1536 && height === 1024, `social image must be 1536 × 1024, found ${width} × ${height}`)
requireCondition(socialImage.length <= 5 * 1024 * 1024, "social image must remain below 5 MB")
requireCondition(socialImageHash === "25af69ae529c13c2b714a866f1e4c8cf72a7bf008d7369979c5b72ad98c15b77", "social image differs from the approved source")

requireCondition(site.includes('path: "/brand/kozak-synth-og.png"'), "central social image path is missing")
requireCondition(site.includes("createArtworkJsonLd"), "artwork structured-data helper is missing")
requireCondition(site.includes("createBreadcrumbJsonLd"), "breadcrumb structured-data helper is missing")
requireCondition(site.includes("createWebsiteJsonLd"), "WebSite structured-data helper is missing")
requireCondition(homePage.includes("createWebsiteJsonLd"), "homepage does not render WebSite structured data")
requireCondition(layout.includes("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"), "Search Console meta verification env is missing")
requireCondition(layout.includes("socialImage.path"), "root social metadata does not use the approved image")
requireCondition(manifest.includes("socialImage.path"), "web manifest does not use the approved image")

requireCondition(sitemap.includes("releaseRegistry.updatedAt"), "sitemap must use a stable content update date")
requireCondition(sitemap.includes("images:"), "sitemap must include image entries")
requireCondition(sitemap.includes("synthArtworks.map"), "sitemap must include all artwork pages")
requireCondition(!sitemap.includes("new Date()"), "sitemap must not claim a new modification time on every request")

requireCondition(robots.includes('disallow: ["/api/"]'), "robots rules must keep API routes out of crawling")
requireCondition(robots.includes('createAbsoluteUrl("/sitemap.xml")'), "robots must publish the canonical sitemap URL")
for (const [source, route] of [[checkoutPage, "/checkout"], [loginPage, "/login"], [dashboardPage, "/dashboard"]]) {
  requireCondition(source.includes("index: false"), `${route} must publish a noindex directive`)
}
requireCondition(artworkPage.includes("createArtworkJsonLd"), "artwork pages do not render artwork structured data")
requireCondition(artworkPage.includes("imagePath: artwork.image"), "artwork social metadata does not use its protected preview")
requireCondition(collectionsPage.includes('"@type": "ItemList"'), "collections page ItemList structured data is missing")
requireCondition(collectionsPage.includes('"@type": "BreadcrumbList"'), "collections breadcrumbs are missing")
requireCondition(envExample.includes("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION="), "Search Console env example is missing")
requireCondition(searchConsoleGuide.includes("https://synth.david-kozak.com/sitemap.xml"), "Search Console guide does not name the production sitemap")

if (failures.length) {
  throw new Error(`SEO validation failed:\n- ${failures.join("\n- ")}`)
}

console.log(`Verified SEO package: approved ${width} × ${height} OG image, image sitemap, robots, structured data and Search Console setup.`)
