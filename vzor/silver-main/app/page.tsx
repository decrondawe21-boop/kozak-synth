import Image from "next/image"
import Link from "next/link"
import { Column, Grid, Heading, Row, Text } from "@once-ui-system/core"
import DynamicReveal from "@/components/dynamic-reveal"
import CollectionName from "@/components/collection-name"
import ElectricPanel from "@/components/electric-panel"
import HeroImageFlip from "@/components/hero-image-flip"
import SiteFrame from "@/components/site-frame"
import StructuredData from "@/components/structured-data"
import SynthArtCard from "@/components/synth-art-card"
import SynthMatrixReveal from "@/components/synth-matrix-reveal"
import { SynthMotionCard } from "@/components/synth-motion"
import { formatEur, synthFaq, synthLicences, synthProcess } from "@/lib/synth-content"
import { synthArtworks, synthCollections } from "@/lib/synth-artworks"
import { createSeoMetadata, createWebsiteJsonLd, siteDescription } from "@/lib/site"

export const metadata = createSeoMetadata({
  description: siteDescription,
  path: "/",
  keywords: ["curated AI art", "human-finished digital art", "digital art Prague"],
})

const websiteJsonLd = createWebsiteJsonLd()

export default function Home() {
  const featured = ["exit-light", "pulse", "heart-repair", "awakening", "bludicka-false-light", "rusalka-bride-of-depths"]
    .map((slug) => synthArtworks.find((artwork) => artwork.slug === slug)!)

  return (
    <SiteFrame>
      <StructuredData id="website-json-ld" data={websiteJsonLd} />
      <section className="synth-hero">
        <DynamicReveal className="synth-hero-reveal" speed="medium" translateY={2}>
          <Column className="synth-hero-copy" gap="24">
            <Text as="p" variant="label-default-s" onBackground="brand-medium">CURATED DIGITAL ART · PRAGUE / WORLDWIDE</Text>
            <Heading as="h1" variant="display-strong-xl">ART THAT FUNDS <em>SECOND CHANCES.</em></Heading>
            <Text as="p" variant="body-default-l" onBackground="neutral-medium">
              Curated digital artworks shaped by human experience, artificial intelligence and meticulous post-production. Verified masters. Explicit licences. Purpose beyond the transaction.
            </Text>
            <Row gap="12" wrap>
              <Link className="primary-action" href="/collections">EXPLORE COLLECTIONS ↗</Link>
              <Link className="secondary-action" href="/commissions">COMMISSION A PIECE</Link>
            </Row>
            <SynthMatrixReveal />
          </Column>
        </DynamicReveal>

        <DynamicReveal className="synth-hero-reveal" delay={0.18} speed="slow" translateY={3}>
          <SynthMotionCard intensity={0.28}>
            <ElectricPanel className="synth-hero-panel">
              <div className="synth-hero-image protected-preview">
                <HeroImageFlip
                  imageUrl="/collections/the-way-back/WEB_PREVIEWS/01_EXIT_LIGHT_WEB_PREVIEW_1600.jpg"
                  imageAlt="Protected preview of Exit Light"
                  quote="Art can fund second chances."
                  text="KOZAK//SYNTH is a commercial practice whose revenue helps sustain the daily work of REST||ART INTEGRACE."
                  frontLabel="CLICK TO REVEAL THE MOTTO"
                  backLabel="WHY THE WORK EXISTS"
                />
              </div>
              <Row className="synth-hero-caption" horizontal="between" gap="16">
                <Text as="span" variant="label-default-s">FEATURED / 001</Text>
                <Text as="strong" variant="heading-strong-m">EXIT LIGHT</Text>
              </Row>
            </ElectricPanel>
          </SynthMotionCard>
        </DynamicReveal>
      </section>

      <section className="synth-section synth-manifesto">
        <DynamicReveal>
          <Column gap="12">
            <Text as="p" variant="label-default-s" onBackground="brand-medium">THE PRACTICE</Text>
            <Heading as="h2" variant="display-strong-l">Not generated. <em>Directed, shaped, finished.</em></Heading>
          </Column>
        </DynamicReveal>
        <DynamicReveal delay={0.12}>
          <ElectricPanel className="synth-copy-panel compact">
            <Text as="p" variant="body-default-l" onBackground="neutral-medium">Every work begins with a human idea and ends with a human decision. AI is one instrument in a deliberate process of direction, selection, compositing, colour and detailed post-production.</Text>
            <Link className="text-action" href="/about">DISCOVER THE PROCESS →</Link>
          </ElectricPanel>
        </DynamicReveal>
      </section>

      <section className="synth-section">
        <DynamicReveal><Row className="synth-section-head" horizontal="between" vertical="end" gap="24" wrap>
          <Column gap="12"><Text as="p" variant="label-default-s" onBackground="brand-medium">01 — COLLECTIONS</Text><Heading as="h2" variant="display-strong-l">Five signals. <em>One human pulse.</em></Heading></Column>
          <Link className="text-action" href="/collections">VIEW ALL 30 WORKS →</Link>
        </Row></DynamicReveal>
        <Grid className="synth-collection-grid" columns={3} gap="20" fillWidth>
          {synthCollections.map((collection) => {
            const artwork = synthArtworks.find((item) => item.collection === collection.id)!
            return <DynamicReveal key={collection.id} delay={Number(collection.number) * 0.07} translateY={2}>
              <Link href={`/collections#${collection.id}`}><SynthMotionCard><ElectricPanel className="synth-collection-card">
                <div className={`synth-collection-image protected-preview ${artwork.imageFit === "contain" ? "is-contain" : ""} ${artwork.surface === "dark" ? "is-dark-surface" : ""}`}><Image src={artwork.image} alt={`Protected preview for ${collection.name}`} fill loading="eager" sizes="(max-width: 720px) 100vw, 33vw" /></div>
                <Text as="span" variant="label-default-s">COLLECTION / {collection.number}</Text>
                <Heading as="h3" variant="heading-strong-xl"><CollectionName name={collection.name} /></Heading>
                <Text as="p" variant="body-default-m" onBackground="neutral-medium">{collection.description}</Text>
              </ElectricPanel></SynthMotionCard></Link>
            </DynamicReveal>
          })}
        </Grid>
      </section>

      <section className="synth-section">
        <DynamicReveal><Column gap="12"><Text as="p" variant="label-default-s" onBackground="brand-medium">02 — SELECTED WORKS</Text><Heading as="h2" variant="display-strong-l">Made to <em>stay with you.</em></Heading></Column></DynamicReveal>
        <Grid className="synth-art-grid" columns={2} gap="20" fillWidth>
          {featured.map((artwork, index) => <DynamicReveal key={artwork.slug} delay={index * .08} translateY={2}><SynthArtCard artwork={artwork} /></DynamicReveal>)}
        </Grid>
      </section>

      <section className="synth-section synth-licensing">
        <DynamicReveal><Column gap="16"><Text as="p" variant="label-default-s" onBackground="brand-medium">03 — LICENSING</Text><Heading as="h2" variant="display-strong-l">Choose how the work <em>lives in the world.</em></Heading><Text as="p" variant="body-default-l" onBackground="neutral-medium">Every release includes the full-resolution artwork, a plain-language PDF licence and a certificate carrying the final file’s SHA-256 fingerprint.</Text><Link className="text-action" href="/licensing">COMPARE ALL RIGHTS →</Link></Column></DynamicReveal>
        <ElectricPanel className="synth-license-list">
          {synthLicences.map((licence) => <div className="synth-license-row" key={licence.id}><span>{licence.number}</span><div><strong>{licence.name}</strong><p>{licence.summary}</p></div><b>FROM {formatEur(licence.price)}</b></div>)}
        </ElectricPanel>
      </section>

      <section className="synth-section">
        <DynamicReveal><Column gap="12"><Text as="p" variant="label-default-s" onBackground="brand-medium">04 — THE PROCESS</Text><Heading as="h2" variant="display-strong-l">Human intent. <em>Synthetic possibility.</em></Heading></Column></DynamicReveal>
        <div className="synth-process-grid">
          {synthProcess.map((step, index) => <DynamicReveal key={step.number} delay={index * .08}><ElectricPanel className="synth-process-card"><span>{step.number}</span><Heading as="h3" variant="heading-strong-l">{step.title}</Heading><Text as="p" variant="body-default-m" onBackground="neutral-medium">{step.text}</Text></ElectricPanel></DynamicReveal>)}
        </div>
      </section>

      <section className="synth-section synth-purpose">
        <DynamicReveal speed="slow" translateY={3}><ElectricPanel><Text as="p" variant="label-default-s" onBackground="brand-medium">05 — PURPOSE · NOT A DONATION</Text><Heading as="h2" variant="display-strong-l">A commercial practice with a <em>social consequence.</em></Heading><Text as="p" variant="body-default-l" onBackground="neutral-medium">Revenue helps finance the daily operation of REST||ART INTEGRACE and its work with people rebuilding their lives. Every purchase remains a standard commercial transaction.</Text><Link className="primary-action" href="/purpose">UNDERSTAND THE PURPOSE ↗</Link></ElectricPanel></DynamicReveal>
      </section>

      <section className="synth-section synth-commission">
        <DynamicReveal><ElectricPanel className="synth-commission-panel"><Text as="p" variant="label-default-s">COMMISSION / 2026</Text><Heading as="h2" variant="display-strong-l">Your story. <em>A singular signal.</em></Heading><Text as="p" variant="body-default-l">Bespoke digital artwork built around your space, release or idea. Personal commissions from €250.</Text><Link className="primary-action" href="/commissions">START A COMMISSION →</Link></ElectricPanel></DynamicReveal>
      </section>

      <section className="synth-section synth-faq">
        <DynamicReveal><Column gap="12"><Text as="p" variant="label-default-s" onBackground="brand-medium">06 — FREQUENT QUESTIONS</Text><Heading as="h2" variant="display-strong-l">Before you <em>acquire.</em></Heading></Column></DynamicReveal>
        <div className="synth-faq-list">{synthFaq.slice(0, 4).map((item) => <details key={item.question}><summary>{item.question}<span>＋</span></summary><p>{item.answer}</p></details>)}</div>
        <Link className="text-action" href="/faq">VIEW ALL QUESTIONS →</Link>
      </section>
    </SiteFrame>
  )
}
