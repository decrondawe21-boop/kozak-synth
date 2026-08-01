import { z } from "zod";
import { artworks,licenses } from "@/lib/artworks";
import { createOrder } from "@/lib/db";
const schema=z.object({artworkSlug:z.string(),licenseId:z.enum(["personal","commercial","extended"]),email:z.string().email(),country:z.string().min(2),terms:z.literal(true),immediate:z.literal(true),withdrawal:z.literal(true)});
export async function POST(request:Request){
 try{const input=schema.parse(await request.json());const artwork=artworks.find(a=>a.slug===input.artworkSlug);const license=licenses.find(l=>l.id===input.licenseId);if(!artwork||!license)return Response.json({error:"Artwork or licence not found."},{status:404});
 if(!artwork.available)return Response.json({error:"This master concept is not available for sale."},{status:409});
 const now=new Date(),expires=new Date(now.getTime()+15*60_000);const order=createOrder({id:`KS-${now.getUTCFullYear()}-${crypto.randomUUID().slice(0,8).toUpperCase()}`,artwork_slug:artwork.slug,license_id:license.id,email:input.email,country:input.country,eur_amount:license.price,crypto_asset:"USDC",crypto_amount:license.price.toFixed(2),blockchain:"Base (test mode)",tx_hash:null,created_at:now.toISOString(),paid_at:null,status:"awaiting_test_payment",license_issue_id:null,quote_expires_at:expires.toISOString()});return Response.json({order});
 }catch(e){return Response.json({error:e instanceof z.ZodError?"Please complete every required field.":"Unable to create order."},{status:400})}
}
