import registrySource from "@/content/release-registry.json"

export type SynthCollectionId = "the-way-back" | "animalia-core" | "relics-of-return" | "astra-mythica" | "temna-balada"
export type SynthArtworkStatus = "concept" | "available" | "edition-pending"
export type FingerprintScope = "local-source" | "supplied-master-record"

export type CollectionCommerce = {
  saleEnabled: boolean
  currency: string
  price: number | null
  editionSize: number | null
  licenceIds: string[]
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
    && commerce.licenceIds.length > 0
    && commerce.requiredDecisions.length === 0
}

export const canAcquireArtwork = (artwork: SynthArtwork) => (
  artwork.status === "available" && isCollectionCommerceReady(getSynthCollection(artwork.collection))
)
