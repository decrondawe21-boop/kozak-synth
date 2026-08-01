"use client";
import { useState } from "react";import { useRouter } from "next/navigation";
export function TestPaymentButton({orderId}:{orderId:string}){const [loading,setLoading]=useState(false),router=useRouter();return <button className="buy-button" style={{maxWidth:420}} disabled={loading} onClick={async()=>{setLoading(true);await fetch(`/api/orders/${orderId}/simulate`,{method:"POST"});router.refresh();setLoading(false)}}>{loading?"SIMULATING…":"SIMULATE CONFIRMED TEST PAYMENT"}</button>}
