import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { Column, Grid, Heading, Row, Text } from "@once-ui-system/core"
import { notFound } from "next/navigation"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"
import StructuredData from "@/components/structured-data"
import { canAcquireArtwork, getSynthArtwork, getSynthCollection, synthArtworks } from "@/lib/synth-artworks"
import { createArtworkJsonLd, createSeoMetadata } from "@/lib/site"

type ArtworkPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return synthArtworks.map((artwork) => ({ slug: artwork.slug }))
}

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const { slug } = await params
  const artwork = getSynthArtwork(slug)
  if (!artwork) return { title: "Artwork not found" }
  const collection = getSynthCollection(artwork.collection)

  return createSeoMetadata({
    title: `${artwork.title} — ${collection.name}`,
    description: artwork.story,
    path: `/artwork/${artwork.slug}`,
    keywords: [collection.name.split("//").join(" "), artwork.title],
    imagePath: artwork.image,
    imageAlt: `${artwork.title} — protected preview from ${collection.name}`,
  })
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params
  const artwork = getSynthArtwork(slug)
  if (!artwork) notFound()
  const collection = getSynthCollection(artwork.collection)
  const canAcquire = canAcquireArtwork(artwork)
  const hasVerifiedMaster = artwork.fingerprintScope === "verified-master"
  const artworkJsonLd = createArtworkJsonLd({
    collectionName: collection.name,
    imagePath: artwork.image,
    slug: artwork.slug,
    story: artwork.story,
    title: artwork.title,
  })

  return (
    <SiteFrame>
      <StructuredData id="artwork-json-ld" data={artworkJsonLd} />
      <Grid className="synth-detail-grid" gap="24" fillWidth>
        <ElectricPanel className="synth-detail-visual">
          <div className={`synth-detail-image protected-preview ${artwork.imageFit === "contain" ? "is-contain" : ""} ${artwork.surface === "dark" ? "is-dark-surface" : ""}`}>
            <Image src={artwork.image} alt={`Protected preview of ${artwork.title}`} fill priority sizes="(max-width: 920px) 100vw, 58vw" />
            <span>KOZAK//SYNTH · PROTECTED PREVIEW</span>
          </div>
        </ElectricPanel>
        <Column className="synth-detail-copy" gap="20">
          <Text as="p" variant="label-default-s" onBackground="brand-medium">{collection.name}</Text>
          <Heading as="h1" variant="display-strong-xl">{artwork.title}</Heading>
          <Text as="p" variant="body-default-l" onBackground="neutral-medium">{artwork.story}</Text>
          <ElectricPanel className="synth-spec-panel">
            <Row horizontal="between"><span>{artwork.fileLabel}</span><strong>{artwork.dimensions}</strong></Row>
            <Row horizontal="between"><span>FORMAT</span><strong>{artwork.format}</strong></Row>
            {artwork.releaseStandard && <Row horizontal="between"><span>RELEASE STANDARD</span><strong>{artwork.releaseStandard}</strong></Row>}
            {artwork.fingerprint && <Row horizontal="between"><span>{artwork.fingerprintLabel}</span><strong>{artwork.fingerprint.slice(0, 16)}…</strong></Row>}
            <Row horizontal="between"><span>STATUS</span><strong>{artwork.status.replace("-", " ").toUpperCase()}</strong></Row>
            {artwork.verificationNote && <p className="synth-spec-note">{artwork.verificationNote}</p>}
          </ElectricPanel>
          {canAcquire ? (
            <Link className="primary-action" href={`/checkout?artwork=${artwork.slug}`}>ACQUIRE · FROM €19 ↗</Link>
          ) : (
            <ElectricPanel className="synth-status-panel">
              <strong>{artwork.status === "concept" ? "MASTER CONCEPT · NOT FOR SALE" : hasVerifiedMaster ? "SALE MASTER VERIFIED · CHECKOUT PENDING" : artwork.releaseStandard ? "RELEASE PREPARATION · EDITION PENDING" : "SALE MASTER · EDITION PENDING"}</strong>
              <p>{artwork.status === "concept" ? "Final release preparation remains pending." : hasVerifiedMaster ? "The master and checksum are verified. Acquisition opens after legal, payment and private-delivery gates pass." : artwork.releaseStandard ? "Final retouch, upscale, colour-managed export and edition approval remain pending." : "Acquisition opens after edition size and certificate numbering are approved."}</p>
            </ElectricPanel>
          )}
        </Column>
      </Grid>
    </SiteFrame>
  )
}
