import crypto from "node:crypto";
import { markOrderPaid } from "@/lib/db";
export async function POST(request:Request){
 const secret=process.env.PAYMENT_WEBHOOK_SECRET;if(!secret)return Response.json({error:"Production webhook is not configured."},{status:503});
 const body=await request.text(),signature=request.headers.get("x-payment-signature")||"";const expected=crypto.createHmac("sha256",secret).update(body).digest("hex");
 const valid=signature.length===expected.length&&crypto.timingSafeEqual(Buffer.from(signature),Buffer.from(expected));if(!valid)return Response.json({error:"Invalid signature"},{status:401});
 const event=JSON.parse(body) as {type:string;orderId:string;txHash:string};if(event.type==="payment.confirmed")markOrderPaid(event.orderId,event.txHash);return Response.json({received:true});
}
