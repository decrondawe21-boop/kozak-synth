import { ArtCard } from "@/components/art-card";
import { artworks, collections } from "@/lib/artworks";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Collections", description: "Explore 24 works across four curated digital art collections." };
export default function CollectionsPage(){
  return <main className="catalog"><header className="page-hero" style={{margin:"-130px -7vw 100px"}}><p className="section-label">24 WORKS · 4 COLLECTIONS</p><h1>THE SIGNAL<br /><em>ARCHIVE.</em></h1><p>Every preview is watermarked. Acquisitions include a full-resolution master, PDF licence and SHA-256 certificate.</p></header>
  {collections.map(c=><section id={c.id} className="catalog-section" key={c.id}><div className="catalog-title"><div><p className="section-label">COLLECTION / {c.number}</p><h2>{c.name}</h2></div><p>{c.description}</p></div><div className="art-grid">{artworks.filter(a=>a.collection===c.id).map(a=><ArtCard key={a.slug} artwork={a}/>)}</div></section>)}</main>
}
