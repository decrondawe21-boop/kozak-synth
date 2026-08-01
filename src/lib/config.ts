export const siteConfig = {
  name: "KOZAK//SYNTH",
  operator: "David Kozák International s.r.o.",
  companyId: "23143614",
  registeredOffice: "Drážďanská 517/52, Krásné Březno, 400 07 Ústí nad Labem, Czech Republic",
  registerEntry: "C 53832, Regional Court in Ústí nad Labem",
  establishedAt: "3 April 2025",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://synth.david-kozak.com",
  redirectUrl: process.env.NEXT_PUBLIC_REDIRECT_URL || "https://art.dk-i.cz",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "studio@david-kozak.com",
  currency: "EUR",
  paymentMode: process.env.PAYMENT_MODE || "test",
} as const;

export const formatEur = (value: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
