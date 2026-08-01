import { Heading, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import SiteFrame from "@/components/site-frame"

export default function AboutPage() {
  return (
    <SiteFrame>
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
