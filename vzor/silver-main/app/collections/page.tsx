import { Heading, Text } from "@once-ui-system/core"
import SiteFrame from "@/components/site-frame"
import CollectionShowcase from "@/components/collection-showcase"
import { synthArtworks, synthCollections } from "@/lib/synth-artworks"

export const metadata = { title: "Collections", description: "30 protected previews across five KOZAK//SYNTH collections." }

export default function CollectionsPage() {
  return (
    <SiteFrame>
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
