export const synthCommonTermsId = "KS-LIC-COMMON-v1.0.0"

export const synthLicences = [
  {
    id: "personal",
    licenceId: "KS-LIC-PERSONAL-v1.0.0",
    number: "01",
    name: "Personal / Collector",
    price: 19,
    editionRange: "P-001/100–P-100/100",
    summary: "Licensed to one natural person for private display, screens and limited non-commercial sharing.",
    permittedUses: [
      "Private storage on owned devices and one private backup.",
      "Personal wallpaper and screen display.",
      "Up to three physical prints for private, non-commercial display.",
      "One flattened social-media derivative, no more than 2000 px on the long edge, on a personal non-commercial profile with reasonable attribution.",
    ],
    boundaries: [
      "No business, professional, client, advertising or monetized use.",
      "No fundraising, merchandise, product packaging or sale of prints.",
      "No use by a company, organization, employer or commercial social profile.",
    ],
  },
  {
    id: "commercial",
    licenceId: "KS-LIC-COMMERCIAL-v1.0.0",
    number: "02",
    name: "Commercial",
    price: 59,
    editionRange: "C-001/025–C-025/025",
    summary: "Licensed to one person or legal entity for its own brand, or one end-client project named in the certificate.",
    permittedUses: [
      "Company websites, social channels, newsletters and presentations.",
      "Organic and paid advertising.",
      "Editorial, campaign, event, album or podcast artwork.",
      "Packaging and finished merchandise, with no digital-impression cap.",
      "Up to 5,000 physical End Product units per Asset.",
    ],
    boundaries: [
      "No multiple unrelated clients or unrelated product lines.",
      "No application or game embedding, film or television distribution.",
      "No source or template distribution and no more than 5,000 physical units.",
    ],
  },
  {
    id: "extended_commercial",
    licenceId: "KS-LIC-EXTENDED-v1.0.0",
    number: "03",
    name: "Extended commercial",
    price: 179,
    editionRange: "X-001/005–X-005/005",
    summary: "Licensed to one legal entity and its owned brands, or one end client named in the certificate.",
    permittedUses: [
      "Every use included in the Commercial licence.",
      "Multiple campaigns and product lines of the same licensee.",
      "Applications and games as a non-extractable visual element.",
      "Film, video, streaming, broadcast, stage and event media.",
      "Up to 50,000 physical End Product units per Asset, with no digital-audience or advertising-impression cap.",
    ],
    boundaries: [
      "Non-exclusive: copyright and exclusivity are not transferred.",
      "No multiple unrelated agency clients or more than one named end client.",
      "More than 50,000 physical units require a signed Custom Licence.",
    ],
  },
] as const

export const synthProhibitedUses = [
  { id: "PU-01", text: "Selling, gifting, sharing or redistributing the Master or a substantially equivalent standalone file." },
  { id: "PU-02", text: "Uploading the Asset as stock, a template, source file, wallpaper pack, media library or standalone download." },
  { id: "PU-03", text: "Supplying layered or editable files, or otherwise allowing extraction of the Asset from an End Product." },
  { id: "PU-04", text: "Logo, trademark, service-mark, business-identifier or registered-design use." },
  { id: "PU-05", text: "NFT minting, tokenization or blockchain-collectible use." },
  { id: "PU-06", text: "AI or ML training, fine-tuning, benchmarking, dataset creation or model building." },
  { id: "PU-07", text: "False authorship, exclusive ownership, guaranteed uniqueness or endorsement claims." },
  { id: "PU-08", text: "Unlawful, deceptive, defamatory, hateful or rights-infringing use." },
  { id: "PU-09", text: "Identifying a depicted fictional person as a real person." },
  { id: "PU-10", text: "Removing or falsifying certificate provenance, edition, hash, buyer or transaction data." },
  { id: "PU-11", text: "Sharing the licence across affiliates, clients or third parties not expressly named or permitted." },
  { id: "PU-12", text: "Exceeding the client, campaign, product-line, audience or physical-unit limits of the purchased tier." },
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
