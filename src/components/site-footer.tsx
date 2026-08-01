import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div><div className="wordmark large">KOZAK<span>{"//"}</span>SYNTH</div><p>AI-BORN. HUMAN-FINISHED.<br />PURPOSE-FUNDED.</p></div>
      <div className="footer-links">
        <div><b>EXPLORE</b><Link href="/collections">Collections</Link><Link href="/commissions">Commissions</Link><Link href="/purpose">Purpose</Link></div>
        <div><b>INFORMATION</b><Link href="/licensing">Licensing</Link><Link href="/faq">FAQ</Link><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/complaints">Complaints</Link></div>
        <div><b>CONTACT</b><Link href="/contact">{siteConfig.email}</Link><span>Ústí nad Labem · Czech Republic</span><span>Company ID {siteConfig.companyId}</span><span>EN / <Link href="/cs">CZ</Link></span></div>
      </div>
      <div className="footer-bottom"><span>© 2026 {siteConfig.operator}</span><span>Commercial digital art · Not a donation</span></div>
    </footer>
  );
}
