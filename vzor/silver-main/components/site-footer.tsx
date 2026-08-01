import Link from "next/link"
import { Column, Grid, Text } from "@once-ui-system/core"
import FooterWeatherMark from "@/components/footer-weather-mark"

export default function SiteFooter() {
  return (
    <footer className="site-footer synth-footer">
      <FooterWeatherMark />
      <div className="footer-brand">
        <div><strong>KOZAK<span>//</span>SYNTH</strong><p>AI-BORN. HUMAN-FINISHED. PURPOSE-FUNDED.</p></div>
      </div>
      <Grid className="footer-grid" columns={3} gap="24" fillWidth>
        <Column gap="8"><Text as="span" variant="label-default-s">EXPLORE</Text><Link href="/collections">Collections</Link><Link href="/commissions">Commissions</Link><Link href="/purpose">Purpose</Link></Column>
        <Column gap="8"><Text as="span" variant="label-default-s">INFORMATION</Text><Link href="/about">About the practice</Link><Link href="/licensing">Licensing</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></Column>
        <Column gap="8"><Text as="span" variant="label-default-s">OPERATOR</Text><span>David Kozák International, s.r.o.</span><span>Company ID 23143614</span><span>Ústí nad Labem · Czech Republic</span></Column>
      </Grid>
      <div className="footer-bottom"><span>© 2026 David Kozák International, s.r.o.</span><span><Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/complaints">Complaints</Link></span><span>Commercial digital art · Not a donation</span></div>
    </footer>
  )
}
