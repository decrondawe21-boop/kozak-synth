"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { licenses, type Artwork } from "@/lib/artworks";
import { formatEur } from "@/lib/config";
export function PurchasePanel({artwork}:{artwork:Artwork}){
 const [license,setLicense]=useState("personal"); const router=useRouter();
 if(!artwork.available){
  const isConcept=artwork.productionStatus==="concept";
  return <div className="concept-notice"><b>{isConcept?"MASTER CONCEPT · NOT FOR SALE":"SALE MASTER · EDITION PENDING"}</b><p>{isConcept?"Final retouch, 6,000+ px upscale, normalized export and release certificate are required before acquisition is enabled.":"The release master and checksum are recorded. Acquisition will open after the final edition size and certificate numbering rules are approved."}</p></div>;
 }
 return <div><div className="license-select">{licenses.map(l=><label className="license-option" key={l.id}><span><input type="radio" name="license" value={l.id} checked={license===l.id} onChange={()=>setLicense(l.id)}/> {l.name}</span><b>{formatEur(l.price)}</b></label>)}</div><button className="buy-button" onClick={()=>router.push(`/checkout?artwork=${artwork.slug}&license=${license}`)}>ACQUIRE WITH USDC · TEST MODE ↗</button></div>
}
