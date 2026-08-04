import { Heading, Text } from "@once-ui-system/core"
import SiteFrame from "@/components/site-frame"
import CollectionShowcase from "@/components/collection-showcase"
import StructuredData from "@/components/structured-data"
import { synthArtworks, synthCollections } from "@/lib/synth-artworks"
import { createAbsoluteUrl, createBreadcrumbJsonLd, createSeoMetadata } from "@/lib/site"

export const metadata = createSeoMetadata({
  title: "Digital art collections",
  description: "Explore 30 protected digital-art previews across five KOZAK//SYNTH collections by David Kozák.",
  path: "/collections",
  keywords: ["digital art collections", "licensed digital art", "David Kozák artwork"],
})

const collectionsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${createAbsoluteUrl("/collections")}#page`,
      name: "KOZAK//SYNTH digital art collections",
      description: "Thirty protected previews across five curated digital-art collections.",
      url: createAbsoluteUrl("/collections"),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: synthArtworks.length,
        itemListElement: synthArtworks.map((artwork, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: artwork.title,
          url: createAbsoluteUrl(`/artwork/${artwork.slug}`),
          image: createAbsoluteUrl(artwork.image),
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: createBreadcrumbJsonLd([
        { name: "KOZAK//SYNTH", path: "/" },
        { name: "Collections", path: "/collections" },
      ]).itemListElement,
    },
  ],
}

export default function CollectionsPage() {
  return (
    <SiteFrame>
      <StructuredData id="collections-json-ld" data={collectionsJsonLd} />
      <header className="synth-page-hero">
        <Text as="p" variant="label-default-s" onBackground="brand-medium">30 WORKS · 5 COLLECTIONS</Text>
        <Heading as="h1" variant="display-strong-xl">THE SIGNAL <em>ARCHIVE.</em></Heading>
        <Text as="p" variant="body-default-l" onBackground="neutral-medium">Watermarked previews only. Release files are identified by SHA-256 and delivered under an explicit licence.</Text>
      </header>
      {synthCollections.map((collection, index) => (
        <CollectionShowcase
          collection={collection}
          artworks={synthArtworks.filter((artwork) => artwork.collection === collection.id)}
          reverse={index % 2 === 1}
          key={collection.id}
        />
      ))}
    </SiteFrame>
  )
}
