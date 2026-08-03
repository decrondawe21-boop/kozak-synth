export const synthLicences = [
  { id: "personal", number: "01", name: "Personal / Collector", price: 19, summary: "Personal display, screens and up to three non-commercial physical prints." },
  { id: "commercial", number: "02", name: "Commercial", price: 59, summary: "Commercial use within the written licence, up to 5,000 physical units." },
  { id: "extended", number: "03", name: "Extended commercial", price: 179, summary: "Extended commercial use within the written licence, up to 50,000 physical units." },
] as const

export const synthProcess = [
  { number: "01", title: "DIRECTION", text: "The concept, emotional register and visual boundaries begin with lived human experience." },
  { number: "02", title: "SYNTHESIS", text: "AI tools are used iteratively—never as a one-click substitute for authorship or judgment." },
  { number: "03", title: "POST-PRODUCTION", text: "Selection, compositing, repair, colour work and detail refinement create the final master." },
  { number: "04", title: "VERIFICATION", text: "A fingerprint, production record and explicit licence accompany each finished work." },
] as const

export const synthFaq = [
  { question: "Is this an NFT?", answer: "No. The current store sells downloadable digital files under a written licence. No token is minted." },
  { question: "What do I receive?", answer: "A release master in sRGB, the selected PDF licence and a certificate recording the artwork, edition and SHA-256 fingerprint." },
  { question: "How do crypto payments work?", answer: "The preview checkout is intentionally disconnected. Production payment remains disabled until provider onboarding, compliance and webhook verification are complete." },
  { question: "What makes each work human-finished?", answer: "Every release goes through human direction, selection, compositing, repair, colour, texture and final-output verification." },
  { question: "Can I use the art commercially?", answer: "Yes, when you select a Commercial or Extended commercial licence and stay within its stated scope." },
] as const

export const formatEur = (value: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value)
