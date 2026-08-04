import type { Metadata } from "next"
import Link from "next/link"
import { Column, Heading, Row, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"
import { getSynthArtwork, getSynthCollection } from "@/lib/synth-artworks"

export const metadata: Metadata = {
  title: "Checkout readiness",
  description: "Release and payment readiness for KOZAK//SYNTH acquisitions.",
  robots: { index: false, follow: false },
}

type CheckoutPageProps = {
  searchParams: Promise<{ artwork?: string | string[] }>
}

const decisionLabels: Record<string, string> = {
  "final-master-export": "Final sale-master export",
  "master-binary-validation": "Master binary verification",
  "master-dimensions": "Final master dimensions",
  "master-hash": "Final master SHA-256",
  price: "Approved EUR pricing",
  "edition-size": "Edition size and numbering",
  "licence-scope": "Approved licence scope",
  "registered-office": "Confirmed registered office",
  "tax-approval": "VAT and EU digital-supply tax approval",
  "legal-approval": "Legal approval of licences and store policies",
  "payment-provider": "Production payment provider",
  "private-delivery": "Private signed delivery and edition ledger",
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams
  const requestedSlug = Array.isArray(params.artwork) ? params.artwork[0] : params.artwork
  const artwork = requestedSlug ? getSynthArtwork(requestedSlug) : undefined
  const collection = artwork ? getSynthCollection(artwork.collection) : undefined
  const blockers = collection?.commerce.requiredDecisions ?? [
    "registered-office",
    "tax-approval",
    "legal-approval",
    "payment-provider",
    "private-delivery",
  ]

  return (
    <SiteFrame>
      <section className="synth-page-hero">
        <Text as="p" variant="label-default-s" onBackground="brand-medium">CHECKOUT · RELEASE GATE</Text>
        <Heading as="h1" variant="display-strong-xl">ACQUISITION PAUSED. <em>RELEASE FIRST.</em></Heading>
        <Text as="p" variant="body-default-l" onBackground="neutral-medium">
          KOZAK//SYNTH will open payment only after the selected work, licence, provider verification and private delivery path have all passed production review.
        </Text>

        <ElectricPanel className="synth-copy-panel">
          <Column gap="20">
            {artwork && collection ? (
              <Column gap="8">
                <Text as="p" variant="label-default-s" onBackground="brand-medium">REQUESTED WORK</Text>
                <Heading as="h2" variant="heading-strong-xl">{artwork.title}</Heading>
                <Text as="p" variant="body-default-m" onBackground="neutral-medium">{collection.name} · {artwork.dimensions} · {artwork.status.replace(/-/g, " ").toUpperCase()}</Text>
              </Column>
            ) : (
              <Column gap="8">
                <Text as="p" variant="label-default-s" onBackground="brand-medium">CATALOGUE STATUS</Text>
                <Heading as="h2" variant="heading-strong-xl">No work is currently released for sale.</Heading>
              </Column>
            )}

            <div className="synth-checkout-gates" aria-label="Requirements before acquisition opens">
              {blockers.map((decision, index) => (
                <Row horizontal="between" gap="16" key={decision}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{decisionLabels[decision] ?? decision}</strong>
                  <b>PENDING</b>
                </Row>
              ))}
            </div>

            <Text as="p" variant="body-default-m" onBackground="neutral-weak">
              The site does not collect payment details, create a blockchain transaction or promise delivery while these gates remain open.
            </Text>
            <Row gap="12" wrap>
              <Link className="primary-action" href="/contact">ASK ABOUT A RELEASE →</Link>
              <Link className="secondary-action" href="/collections">RETURN TO COLLECTIONS</Link>
            </Row>
          </Column>
        </ElectricPanel>
      </section>
    </SiteFrame>
  )
}
