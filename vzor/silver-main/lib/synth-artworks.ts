import registrySource from "@/content/release-registry.json"

export type SynthCollectionId = "the-way-back" | "animalia-core" | "relics-of-return" | "astra-mythica" | "temna-balada"
export type SynthArtworkStatus = "concept" | "available" | "edition-pending"
export type FingerprintScope = "local-source" | "supplied-master-record" | "verified-master"
export type LicenceTypeId = "personal" | "commercial" | "extended_commercial"
export type LicenceId = "KS-LIC-PERSONAL-v1.0.0" | "KS-LIC-COMMERCIAL-v1.0.0" | "KS-LIC-EXTENDED-v1.0.0"

export type LicenceTier = {
  typeId: LicenceTypeId
  licenceId: LicenceId
  commonTermsId: "KS-LIC-COMMON-v1.0.0"
  code: "P" | "C" | "X"
  priceEur: number
  editionSize: number
  editionPattern: string
}

export type CollectionCommerce = {
  saleEnabled: boolean
  currency: string
  price: number | null
  editionSize: number | null
  licenceTypeIds: LicenceTypeId[]
  licenceIds: LicenceId[]
  commonTermsId: "KS-LIC-COMMON-v1.0.0"
  licenceTiers: LicenceTier[]
  bundlePricesEur: Record<LicenceTypeId, number>
  certificateTemplate: string
  requiredDecisions: string[]
}

type RegistryArtwork = {
  slug: string
  title: string
  story: string
  preview: string
  imageFit: "cover" | "contain"
  surface: "light" | "dark"
  fileLabel: string
  dimensions: string
  format: string
  fingerprint: string
  fingerprintLabel: string
  fingerprintScope: FingerprintScope
  releaseStandard: string | null
  verificationNote: string | null
  status: SynthArtworkStatus
}

type RegistryCollection = {
  id: SynthCollectionId
  number: string
  name: string
  tagline: string
  description: string
  recordUrl: string | null
  releaseState: string
  resolutionClaim?: string
  commerce: CollectionCommerce
  artworks: RegistryArtwork[]
}

type ReleaseRegistry = {
  schemaVersion: number
  updatedAt: string
  brand: string
  operator: string
  canonicalApp: string
  canonicalUrlEnv: string
  licenceSource: string
  requiredOrderFields: string[]
  releaseAudit: {
    releaseId: string
    auditedAt: string
    masterCount: number
    previewCount: number
    masterSha256Verified: boolean
    publicMasters: boolean
  }
  collections: RegistryCollection[]
}

export type SynthCollection = Omit<RegistryCollection, "recordUrl" | "artworks"> & {
  recordUrl?: string
}

export type SynthArtwork = Omit<RegistryArtwork, "preview" | "releaseStandard" | "verificationNote"> & {
  collection: SynthCollectionId
  image: string
  releaseStandard?: string
  verificationNote?: string
}

export const releaseRegistry = registrySource as ReleaseRegistry

export const synthCollections: SynthCollection[] = releaseRegistry.collections.map((collection) => ({
  id: collection.id,
  number: collection.number,
  name: collection.name,
  tagline: collection.tagline,
  description: collection.description,
  releaseState: collection.releaseState,
  resolutionClaim: collection.resolutionClaim,
  commerce: collection.commerce,
  recordUrl: collection.recordUrl ?? undefined,
}))

export const synthArtworks: SynthArtwork[] = releaseRegistry.collections.flatMap((collection) => (
  collection.artworks.map((artwork) => ({
    slug: artwork.slug,
    title: artwork.title,
    collection: collection.id,
    story: artwork.story,
    image: artwork.preview,
    imageFit: artwork.imageFit,
    surface: artwork.surface,
    fileLabel: artwork.fileLabel,
    dimensions: artwork.dimensions,
    format: artwork.format,
    fingerprint: artwork.fingerprint,
    fingerprintLabel: artwork.fingerprintLabel,
    fingerprintScope: artwork.fingerprintScope,
    releaseStandard: artwork.releaseStandard ?? undefined,
    verificationNote: artwork.verificationNote ?? undefined,
    status: artwork.status,
  }))
))

export const getSynthArtwork = (slug: string) => synthArtworks.find((artwork) => artwork.slug === slug)
export const getSynthCollection = (id: SynthCollectionId) => synthCollections.find((collection) => collection.id === id)!

export const isCollectionCommerceReady = (collection: SynthCollection) => {
  const { commerce } = collection

  return commerce.saleEnabled
    && Number.isFinite(commerce.price)
    && Number(commerce.price) > 0
    && Number.isInteger(commerce.editionSize)
    && Number(commerce.editionSize) > 0
    && commerce.licenceTypeIds.length > 0
    && commerce.licenceIds.length > 0
    && commerce.licenceTiers.length === commerce.licenceTypeIds.length
    && commerce.licenceTiers.length === commerce.licenceIds.length
    && commerce.licenceTiers.every((tier) => (
      tier.priceEur > 0
      && tier.editionSize > 0
      && commerce.licenceTypeIds.includes(tier.typeId)
      && commerce.licenceIds.includes(tier.licenceId)
      && tier.commonTermsId === commerce.commonTermsId
    ))
    && commerce.requiredDecisions.length === 0
}

export const canAcquireArtwork = (artwork: SynthArtwork) => (
  artwork.status === "available" && isCollectionCommerceReady(getSynthCollection(artwork.collection))
)
