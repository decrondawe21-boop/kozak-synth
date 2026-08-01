import type { Metadata } from "next"

const normalizeOrigin = (value: string) => {
  const withProtocol = value.startsWith("http://") || value.startsWith("https://") ? value : `https://${value}`
  return withProtocol.replace(/\/$/, "")
}

export const siteConfig = {
  name: "KOZAK//SYNTH",
  operator: "David Kozák International, s.r.o.",
  companyId: "23143614",
  registeredOffice: "Drážďanská 517/52, Krásné Březno, 400 07 Ústí nad Labem, Czech Republic",
  registerEntry: "C 53832, Regional Court in Ústí nad Labem",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "studio@david-kozak.com",
  primaryOrigin: normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL || "https://synth.david-kozak.com"),
  redirectHosts: (process.env.NEXT_PUBLIC_REDIRECT_HOSTS || "art.dk-i.cz").split(",").map((host) => host.trim()).filter(Boolean),
  reservedDomains: ["d-international.eu"],
} as const

export const productionUrl = siteConfig.primaryOrigin
export const alternateProductionUrls = siteConfig.redirectHosts.map((host) => normalizeOrigin(host))

const productionUrlCandidates = [productionUrl, ...alternateProductionUrls]

export function getSiteUrl() {
  const rawUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    productionUrl

  const normalizedUrl = normalizeOrigin(rawUrl)
  const isKnownProductionUrl = productionUrlCandidates.some((candidate) => candidate === normalizedUrl)

  if (process.env.NEXT_PUBLIC_SITE_URL || isKnownProductionUrl) {
    return normalizedUrl
  }

  return productionUrl
}

export function createAbsoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return new URL(normalizedPath, getSiteUrl()).toString()
}

export const siteName = siteConfig.name
export const siteDescription =
  "AI-born, human-finished digital art with verified masters, explicit licences and a purpose beyond the transaction."
export const siteKeywords = [
  "KOZAK//SYNTH",
  "David Kozák",
  "digital art",
  "AI-assisted art",
  "licensed digital artwork",
  "ANIMALIA CORE",
  "RELICS OF RETURN",
  "ASTRA MYTHICA",
  "TEMNÁ BALADA",
  "Slavic folklore art",
  "THE WAY BACK",
  "REST ART INTEGRACE",
]
export const twitterCreator = "@DavidKozak"

export function createJsonLd(path = "/") {
  const url = createAbsoluteUrl(path)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${productionUrl}/#website`,
        name: siteName,
        url: productionUrl,
        inLanguage: "en",
        description: siteDescription,
        publisher: {
          "@id": `${productionUrl}/#person`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${productionUrl}/#person`,
        name: siteConfig.operator,
        url: productionUrl,
        sameAs: ["https://david-kozak.com"],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: siteName,
        isPartOf: {
          "@id": `${productionUrl}/#website`,
        },
        about: {
          "@id": `${productionUrl}/#person`,
        },
        inLanguage: "en",
      },
    ],
  }
}

export function createSeoMetadata({
  description,
  keywords = [],
  path = "/",
  title,
}: {
  description: string
  keywords?: string[]
  path?: string
  title?: string
}): Metadata {
  const canonical = createAbsoluteUrl(path)
  const metadataTitle = title ? `${title} | ${siteName}` : siteName

  return {
    title: title ?? siteName,
    description,
    keywords: [...siteKeywords, ...keywords],
    alternates: {
      canonical,
      languages: {
        en: canonical,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName,
      title: metadataTitle,
      description,
      images: [
        {
          url: createAbsoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: metadataTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description,
      creator: twitterCreator,
      images: [createAbsoluteUrl("/twitter-image")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  }
}
