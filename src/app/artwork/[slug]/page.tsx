import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArtVisual } from "@/components/art-visual";
import { artworks, getArtwork, getCollection, licenses } from "@/lib/artworks";
import { formatEur, siteConfig } from "@/lib/config";
import { PurchasePanel } from "./purchase-panel";
export function generateStaticParams(){return artworks.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const art=getArtwork(slug); if(!art)return {}; return {title:art.title,description:art.story,alternates:{canonical:`/artwork/${slug}`}};
}
export default async function ArtworkPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const art=getArtwork(slug); if(!art)notFound(); const collection=getCollection(art.collection);
 const jsonLd={"@context":"https://schema.org","@type":"Product",name:art.title,description:art.story,brand:{ "@type":"Brand",name:siteConfig.name},offers:licenses.map(l=>({"@type":"Offer",priceCurrency:"EUR",price:l.price,availability:art.available?"https://schema.org/InStock":"https://schema.org/OutOfStock",url:`${siteConfig.url}/artwork/${slug}`}))};
 return <main className="detail"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/><ArtVisual artwork={art} priority/><div className="detail-info"><p className="kicker">{collection.name} · {art.edition}</p><h1>{art.title}</h1><p className="detail-story">{art.story}</p><div className="specs"><div><span>FILE</span><b>{art.format}</b></div><div><span>DIMENSIONS</span><b>{art.dimensions}</b></div><div><span>CREATION</span><b>AI-ASSISTED / HUMAN-DIRECTED</b></div><div><span>PRODUCTION</span><b>{art.productionStatus==="concept"?"CONCEPT · FINAL RETOUCH PENDING":"HUMAN-FINISHED"}</b></div><div><span>{art.productionStatus==="concept"?"CONCEPT HASH":"FINGERPRINT"}</span><b>{art.fingerprint.slice(0,20)}…</b></div><div><span>STATUS</span><b>{art.available?"AVAILABLE":"NOT FOR SALE"}</b></div></div><PurchasePanel artwork={art}/>{art.available&&<p style={{fontSize:10,color:"#89918c",lineHeight:1.6,marginTop:18}}>From {formatEur(19)}. Digital file and licence. This purchase is a commercial transaction, not a donation.</p>}</div></main>;
}
