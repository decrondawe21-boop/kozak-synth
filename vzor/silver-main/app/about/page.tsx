import { Heading, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"
import StructuredData from "@/components/structured-data"
import { createBreadcrumbJsonLd, createSeoMetadata } from "@/lib/site"

export const metadata = createSeoMetadata({
  title: "About the practice",
  description: "How David Kozák directs, selects and finishes AI-assisted digital art for KOZAK//SYNTH.",
  path: "/about",
  keywords: ["David Kozák artist", "AI-assisted digital art process", "human-finished digital art"],
})

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "KOZAK//SYNTH", path: "/" },
  { name: "About the practice", path: "/about" },
])

export default function AboutPage() {
  return (
    <SiteFrame>
      <StructuredData id="about-breadcrumbs-json-ld" data={breadcrumbJsonLd} />
      <section className="synth-page-hero">
        <Text as="p" variant="label-default-s" onBackground="brand-medium">THE PRACTICE</Text>
        <Heading as="h1" variant="display-strong-xl">NOT GENERATED. <em>DIRECTED, SHAPED, FINISHED.</em></Heading>
        <ElectricPanel className="synth-copy-panel">
          <Text as="p" variant="body-default-l" onBackground="neutral-medium">Every work begins with a human idea and ends with a human decision. Artificial intelligence is one instrument in a deliberate process of direction, selection, compositing, colour and detailed post-production.</Text>
          <Text as="p" variant="body-default-m" onBackground="neutral-weak">Protected previews are visibly watermarked. Delivered masters are identified by SHA-256 and accompanied by an explicit licence and certificate.</Text>
        </ElectricPanel>
      </section>
    </SiteFrame>
  )
}
