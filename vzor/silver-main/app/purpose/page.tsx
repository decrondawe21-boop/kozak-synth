import { Heading, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"
import StructuredData from "@/components/structured-data"
import { createBreadcrumbJsonLd, createSeoMetadata } from "@/lib/site"

export const metadata = createSeoMetadata({
  title: "Purpose",
  description: "How the commercial KOZAK//SYNTH art practice helps sustain the work of REST||ART INTEGRACE.",
  path: "/purpose",
  keywords: ["art and reintegration", "REST ART INTEGRACE", "social impact digital art"],
})

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "KOZAK//SYNTH", path: "/" },
  { name: "Purpose", path: "/purpose" },
])

export default function PurposePage() {
  return (
    <SiteFrame>
      <StructuredData id="purpose-breadcrumbs-json-ld" data={breadcrumbJsonLd} />
      <section className="synth-page-hero">
        <Text as="p" variant="label-default-s" onBackground="brand-medium">PURPOSE · NOT A DONATION</Text>
        <Heading as="h1" variant="display-strong-xl">ART THAT FUNDS <em>SECOND CHANCES.</em></Heading>
        <ElectricPanel className="synth-copy-panel">
          <Text as="p" variant="body-default-l" onBackground="neutral-medium">KOZAK//SYNTH is a commercial digital-art practice operated by David Kozák International, s.r.o. Revenue helps finance the daily operation of REST||ART INTEGRACE and its work with people rebuilding their lives.</Text>
          <Text as="p" variant="body-default-m" onBackground="neutral-weak">A purchase is a standard commercial transaction for a digital file and written licence. It is not a donation or public collection.</Text>
        </ElectricPanel>
      </section>
    </SiteFrame>
  )
}
