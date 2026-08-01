import Link from "next/link";
import { ArtVisual } from "@/components/art-visual";
import { ArtCard } from "@/components/art-card";
import { artworks, collections, licenses } from "@/lib/artworks";
import { formatEur } from "@/lib/config";

export default function Home() {
  const featured = artworks.filter((a) => a.featured);
  return (
    <main>
      <section className="hero">
        <ArtVisual artwork={artworks[0]} priority className="hero-art" />
        <div className="hero-noise" />
        <div className="hero-content">
          <p className="eyebrow"><span /> CURATED DIGITAL ART · PRAGUE / WORLDWIDE</p>
          <h1>ART THAT FUNDS<br /><em>SECOND CHANCES.</em></h1>
          <p className="hero-copy">Curated digital artworks shaped by human experience, artificial intelligence and meticulous post-production. Pay in crypto. Own something with purpose.</p>
          <div className="actions"><Link href="/collections" className="button primary">EXPLORE COLLECTIONS <b>↗</b></Link><Link href="/commissions" className="button ghost">COMMISSION A PIECE</Link></div>
        </div>
        <div className="hero-index"><span>FEATURED WORK / 001</span><b>Exit Light</b><span>THE WAY BACK · 2026</span></div>
        <div className="scroll">SCROLL TO DISCOVER ↓</div>
      </section>

      <section className="manifesto section">
        <p className="section-label">THE PRACTICE</p>
        <h2>Not generated.<br /><em>Directed, shaped, finished.</em></h2>
        <div className="manifesto-copy"><p>Every work begins with a human idea and ends with a human decision. Artificial intelligence is one instrument in a deliberate process of direction, selection, compositing, colour and detailed post-production.</p><Link href="/about">DISCOVER THE PROCESS →</Link></div>
      </section>

      <section className="collections section">
        <div className="section-head"><div><p className="section-label">01 — COLLECTIONS</p><h2>Four signals.<br />One <em>human pulse.</em></h2></div><Link href="/collections">VIEW ALL 24 WORKS →</Link></div>
        <div className="collection-grid">
          {collections.map((collection, index) => {
            const art = artworks.find((a) => a.collection === collection.id)!;
            return <Link href={`/collections#${collection.id}`} className="collection-card" key={collection.id}><ArtVisual artwork={art} /><div className="collection-number">{collection.number}</div><div className="collection-info"><span>COLLECTION / 0{index + 1}</span><h3>{collection.name}</h3><p>{collection.short}</p><b>EXPLORE COLLECTION →</b></div></Link>;
          })}
        </div>
      </section>

      <section className="featured section">
        <div className="section-head"><div><p className="section-label">02 — SELECTED WORKS</p><h2>Made to <em>stay with you.</em></h2></div></div>
        <div className="art-grid">{featured.map((art, i) => <ArtCard key={art.slug} artwork={art} large={i === 0} />)}</div>
      </section>

      <section className="licenses section">
        <div><p className="section-label">03 — LICENSING</p><h2>Choose how the work<br /><em>lives in the world.</em></h2><p>Every purchase includes the full-resolution artwork, a clear PDF licence and a certificate with the final file’s SHA-256 fingerprint.</p><Link href="/licensing">COMPARE ALL RIGHTS →</Link></div>
        <div className="license-list">{licenses.map((license, index) => <div className="license-row" key={license.id}><span>0{index + 1}</span><div><h3>{license.name}</h3><p>{license.summary}</p></div><b>{formatEur(license.price)}</b></div>)}</div>
      </section>

      <section className="process section">
        <p className="section-label">04 — THE PROCESS</p><h2>Human intent,<br /><em>synthetic possibility.</em></h2>
        <div className="process-grid">{[["01","DIRECTION","The concept, emotional register and visual boundaries begin with lived human experience."],["02","SYNTHESIS","AI tools are used iteratively—never as a one-click substitute for authorship or judgment."],["03","POST-PRODUCTION","Selection, compositing, repair, colour work and detail refinement create the final master."],["04","VERIFICATION","A fingerprint, production record and explicit licence accompany each finished work."]].map(x=><div key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div>
      </section>

      <section className="purpose section">
        <div><p className="section-label">05 — PURPOSE</p><h2>A commercial practice<br />with a <em>social consequence.</em></h2></div>
        <div><p>KOZAK//SYNTH is a commercial project of David Kozák International. Revenue from every purchase helps finance the daily operation of REST||ART INTEGRACE and its work with people rebuilding their lives.</p><p>Your purchase is a standard commercial transaction—not a donation or public collection.</p><Link href="/purpose" className="button primary">UNDERSTAND THE PURPOSE ↗</Link></div>
      </section>

      <section className="commission section">
        <span>COMMISSION / 2026</span><h2>Your story.<br /><em>A singular signal.</em></h2><p>Bespoke digital artwork built around your space, release or idea. From €250.</p><Link href="/commissions" className="button light">START A COMMISSION →</Link>
      </section>

      <section className="faq section"><p className="section-label">06 — FREQUENT QUESTIONS</p><h2>Before you <em>acquire.</em></h2>{[["Is this an NFT?","No. The MVP sells downloadable digital files under a written licence. No token is minted."],["How do crypto payments work?","The preview checkout uses test-mode USDC on Base. Production payment remains disabled until provider onboarding and webhook credentials are approved."],["What makes each work human-finished?","Every piece goes through selection, compositing, repair, colour, texture and final-output verification by a human."],["Can I use the art commercially?","Yes, when you select a Commercial or Extended commercial licence and stay within its stated scope."]].map(([q,a])=><details key={q}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</section>
    </main>
  );
}
