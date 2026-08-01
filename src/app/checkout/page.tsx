import { Suspense } from "react";
import { CheckoutForm } from "./checkout-form";
export default function CheckoutPage(){return <main className="checkout"><Suspense fallback={<p>Preparing checkout…</p>}><CheckoutForm/></Suspense></main>}
