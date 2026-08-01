import Link from "next/link"
import { Heading, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"

export default function CheckoutPage() {
  return (
    <SiteFrame>
      <section className="synth-page-hero">
        <Text as="p" variant="label-default-s" onBackground="brand-medium">CHECKOUT · SAFE PREVIEW</Text>
        <Heading as="h1" variant="display-strong-xl">PAYMENT FLOW <em>NOT CONNECTED.</em></Heading>
        <ElectricPanel className="synth-copy-panel">
          <Text as="p" variant="body-default-l" onBackground="neutral-medium">This reverse-integration branch demonstrates the Silver storefront. It does not collect payment or personal data.</Text>
          <Text as="p" variant="body-default-m" onBackground="neutral-weak">The production checkout, order database, webhook verification and PDF certificate flow remain in the primary KOZAK//SYNTH application until they are deliberately migrated and audited.</Text>
          <Link className="secondary-action" href="/collections">RETURN TO COLLECTIONS</Link>
        </ElectricPanel>
      </section>
    </SiteFrame>
  )
}
