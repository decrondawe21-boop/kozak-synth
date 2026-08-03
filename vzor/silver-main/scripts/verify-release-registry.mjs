import { access, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const appRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const publicRoot = path.join(appRoot, "public")
const registryPath = path.join(appRoot, "content", "release-registry.json")
const registry = JSON.parse(await readFile(registryPath, "utf8"))

const expectedCollections = ["the-way-back", "animalia-core", "relics-of-return", "astra-mythica", "temna-balada"]
const expectedCommonTermsId = "KS-LIC-COMMON-v1.0.0"
const expectedLicenceTiers = [
  { typeId: "personal", licenceId: "KS-LIC-PERSONAL-v1.0.0", code: "P", priceEur: 19, editionSize: 100, editionPattern: "P-%03d/100" },
  { typeId: "commercial", licenceId: "KS-LIC-COMMERCIAL-v1.0.0", code: "C", priceEur: 59, editionSize: 25, editionPattern: "C-%03d/025" },
  { typeId: "extended_commercial", licenceId: "KS-LIC-EXTENDED-v1.0.0", code: "X", priceEur: 179, editionSize: 5, editionPattern: "X-%03d/005" },
]
const expectedLicenceTypeIds = expectedLicenceTiers.map((tier) => tier.typeId)
const expectedLicenceIds = expectedLicenceTiers.map((tier) => tier.licenceId)
const expectedOrderFields = [
  "licence_type_id",
  "licence_id",
  "common_terms_id",
  "edition_id",
  "certificate_id",
  "terms_accepted_at",
  "terms_document_sha256",
  "product_id",
  "master_sha256",
  "licensee_name",
  "named_end_client",
  "order_id",
  "payment_evidence",
]
const allowedStatuses = new Set(["concept", "available", "edition-pending"])
const allowedFingerprintScopes = new Set(["local-source", "supplied-master-record", "verified-master"])
const slugs = new Set()
const failures = []

const requireCondition = (condition, message) => {
  if (!condition) failures.push(message)
}

requireCondition(registry.schemaVersion === 1, "schemaVersion must be 1")
requireCondition(registry.brand === "KOZAK//SYNTH", "brand must be KOZAK//SYNTH")
requireCondition(registry.operator === "David Kozák International, s.r.o.", "operator is incorrect")
requireCondition(registry.canonicalApp === "vzor/silver-main", "canonicalApp is incorrect")
requireCondition(registry.canonicalUrlEnv === "NEXT_PUBLIC_SITE_URL", "canonicalUrlEnv is incorrect")
requireCondition(registry.licenceSource === "content/licences/17_LICENSE_IDS_SCOPE_AND_PROHIBITED_USES.md", "licenceSource is incorrect")
requireCondition(JSON.stringify(registry.requiredOrderFields) === JSON.stringify(expectedOrderFields), "required order fields are incomplete or incorrectly ordered")
requireCondition(registry.releaseAudit?.releaseId === "KOZAK_SYNTH_RELEASE_2026_08_02", "release audit ID is incorrect")
requireCondition(registry.releaseAudit?.masterCount === 30, "release audit must cover 30 masters")
requireCondition(registry.releaseAudit?.previewCount === 30, "release audit must cover 30 previews")
requireCondition(registry.releaseAudit?.masterSha256Verified === true, "release master hashes are not marked verified")
requireCondition(registry.releaseAudit?.publicMasters === false, "release audit must prohibit public masters")
requireCondition(Array.isArray(registry.collections), "collections must be an array")
requireCondition(registry.collections?.length === 5, "registry must contain exactly five collections")

try {
  await access(path.join(appRoot, ...registry.licenceSource.split("/")))
} catch {
  failures.push(`licence source is missing: ${registry.licenceSource}`)
}

for (const [collectionIndex, collection] of (registry.collections ?? []).entries()) {
  const location = `collections[${collectionIndex}]`
  requireCondition(collection.id === expectedCollections[collectionIndex], `${location} has incorrect order or id`)
  requireCondition(collection.number === String(collectionIndex + 1).padStart(2, "0"), `${location} has incorrect number`)
  requireCondition(Array.isArray(collection.artworks) && collection.artworks.length === 6, `${location} must contain six artworks`)
  requireCondition(collection.commerce?.currency === "EUR", `${location} commerce currency must be EUR`)
  requireCondition(typeof collection.commerce?.saleEnabled === "boolean", `${location} saleEnabled must be boolean`)
  requireCondition(collection.releaseState === "sale-master-verified", `${location} does not have a verified sale-master state`)
  requireCondition(collection.commerce?.price === 19, `${location} entry price must be EUR 19`)
  requireCondition(collection.commerce?.editionSize === 130, `${location} total tier capacity must be 130`)
  requireCondition(JSON.stringify(collection.commerce?.licenceTypeIds) === JSON.stringify(expectedLicenceTypeIds), `${location} licence type IDs are incorrect`)
  requireCondition(JSON.stringify(collection.commerce?.licenceIds) === JSON.stringify(expectedLicenceIds), `${location} immutable licence IDs are incorrect`)
  requireCondition(collection.commerce?.commonTermsId === expectedCommonTermsId, `${location} common terms ID is incorrect`)
  requireCondition(collection.commerce?.licenceTiers?.length === 3, `${location} must define three licence tiers`)
  requireCondition(collection.commerce?.licenceTiers?.reduce((sum, tier) => sum + tier.editionSize, 0) === 130, `${location} licence-tier capacities must total 130`)
  for (const [tierIndex, expectedTier] of expectedLicenceTiers.entries()) {
    const tier = collection.commerce?.licenceTiers?.[tierIndex]
    requireCondition(tier?.typeId === expectedTier.typeId, `${location}.licenceTiers[${tierIndex}] has an incorrect type ID`)
    requireCondition(tier?.licenceId === expectedTier.licenceId, `${location}.licenceTiers[${tierIndex}] has an incorrect licence ID`)
    requireCondition(tier?.commonTermsId === expectedCommonTermsId, `${location}.licenceTiers[${tierIndex}] has an incorrect common terms ID`)
    requireCondition(tier?.code === expectedTier.code, `${location}.licenceTiers[${tierIndex}] has an incorrect edition code`)
    requireCondition(tier?.priceEur === expectedTier.priceEur, `${location}.licenceTiers[${tierIndex}] has an incorrect price`)
    requireCondition(tier?.editionSize === expectedTier.editionSize, `${location}.licenceTiers[${tierIndex}] has an incorrect capacity`)
    requireCondition(tier?.editionPattern === expectedTier.editionPattern, `${location}.licenceTiers[${tierIndex}] has an incorrect edition pattern`)
  }
  requireCondition(Array.isArray(collection.commerce?.requiredDecisions), `${location} requiredDecisions must be an array`)

  if (collection.commerce?.saleEnabled) {
    requireCondition(Number.isFinite(collection.commerce.price) && collection.commerce.price > 0, `${location} needs a positive price before sale`)
    requireCondition(Number.isInteger(collection.commerce.editionSize) && collection.commerce.editionSize > 0, `${location} needs an edition size before sale`)
    requireCondition(collection.commerce.licenceIds?.length > 0, `${location} needs at least one licence before sale`)
    requireCondition(collection.commerce.requiredDecisions.length === 0, `${location} still has unresolved sale decisions`)
  }

  const certificatePath = path.join(appRoot, ...collection.commerce.certificateTemplate.split("/"))
  try {
    await access(certificatePath)
  } catch {
    failures.push(`${location} certificate template is missing: ${collection.commerce.certificateTemplate}`)
  }

  let collectionRecord
  if (collection.recordUrl) {
    const recordPath = path.join(publicRoot, ...collection.recordUrl.replace(/^\//, "").split("/"))
    try {
      await access(recordPath)
      collectionRecord = JSON.parse(await readFile(recordPath, "utf8"))
    } catch {
      failures.push(`${location} public collection record is missing: ${collection.recordUrl}`)
    }
  }

  for (const [artworkIndex, artwork] of (collection.artworks ?? []).entries()) {
    const artworkLocation = `${location}.artworks[${artworkIndex}]`
    requireCondition(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(artwork.slug), `${artworkLocation} has an invalid slug`)
    requireCondition(!slugs.has(artwork.slug), `${artworkLocation} duplicates slug ${artwork.slug}`)
    slugs.add(artwork.slug)
    requireCondition(allowedStatuses.has(artwork.status), `${artworkLocation} has an invalid status`)
    requireCondition(allowedFingerprintScopes.has(artwork.fingerprintScope), `${artworkLocation} has an invalid fingerprintScope`)
    requireCondition(/^[a-f0-9]{64}$/.test(artwork.fingerprint), `${artworkLocation} has an invalid SHA-256 fingerprint`)
    requireCondition(artwork.preview.startsWith("/"), `${artworkLocation} preview must be root-relative`)
    requireCondition(!/SALE_MASTERS|_SALE_MASTER_/i.test(artwork.preview), `${artworkLocation} exposes a sale-master path`)
    requireCondition(artwork.status !== "available" || collection.commerce.saleEnabled, `${artworkLocation} is available while sales are disabled`)
    requireCondition(artwork.fingerprintScope !== "supplied-master-record" || Boolean(artwork.verificationNote), `${artworkLocation} must explain supplied-record verification scope`)
    requireCondition(artwork.fingerprintScope === "verified-master", `${artworkLocation} is not tied to an independently verified master`)
    requireCondition(artwork.status === "edition-pending", `${artworkLocation} must remain edition-pending while checkout is gated`)

    const previewPath = path.join(publicRoot, ...artwork.preview.replace(/^\//, "").split("/"))
    try {
      await access(previewPath)
    } catch {
      failures.push(`${artworkLocation} preview is missing: ${artwork.preview}`)
    }

    const recordArtwork = collectionRecord?.artworks?.[artworkIndex]
    if (recordArtwork) {
      const expectedDimensions = `${recordArtwork.dimensions?.[0]} × ${recordArtwork.dimensions?.[1]} px`
      const recordDirectory = path.posix.dirname(collection.recordUrl)
      const expectedPreview = path.posix.join(recordDirectory, recordArtwork.preview)
      requireCondition(recordArtwork.sha256 === artwork.fingerprint, `${artworkLocation} fingerprint differs from public collection record`)
      requireCondition(expectedDimensions === artwork.dimensions, `${artworkLocation} dimensions differ from public collection record`)
      requireCondition(expectedPreview === artwork.preview, `${artworkLocation} preview differs from public collection record`)
    } else {
      failures.push(`${artworkLocation} is missing from its public collection record`)
    }
  }
}

requireCondition(slugs.size === 30, `registry must contain 30 unique artwork slugs, found ${slugs.size}`)
requireCondition(!slugs.has("system-error"), "retired AFTER SYSTEM artwork remains in registry")

if (failures.length) {
  throw new Error(`Release registry validation failed:\n- ${failures.join("\n- ")}`)
}

const unresolved = registry.collections.reduce((total, collection) => total + collection.commerce.requiredDecisions.length, 0)
console.log(`Verified release registry: ${registry.collections.length} collections, ${slugs.size} artworks, ${unresolved} explicit release decisions remain.`)
