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
export const socialImage = {
  path: "/brand/kozak-synth-og.png",
  width: 1536,
  height: 1024,
  alt: "KOZAK//SYNTH — curated digital art at synth.david-kozak.com",
} as const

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

export function createJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${productionUrl}/#organization`,
        name: siteConfig.operator,
        url: productionUrl,
        logo: {
          "@type": "ImageObject",
          url: createAbsoluteUrl("/icons/icon-512.png"),
          width: 512,
          height: 512,
        },
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Drážďanská 517/52",
          addressLocality: "Ústí nad Labem",
          postalCode: "400 07",
          addressCountry: "CZ",
        },
        founder: {
          "@id": `${productionUrl}/#artist`,
        },
        sameAs: ["https://david-kozak.com"],
      },
      {
        "@type": "Person",
        "@id": `${productionUrl}/#artist`,
        name: "David Kozák",
        url: "https://david-kozak.com",
      },
    ],
  }
}

export function createWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${productionUrl}/#website`,
    name: siteName,
    alternateName: "KOZAK SYNTH",
    url: productionUrl,
    inLanguage: "en",
    description: siteDescription,
    publisher: {
      "@id": `${productionUrl}/#organization`,
    },
  }
}

const createBreadcrumbItems = (items: Array<{ name: string; path: string }>) => items.map((item, index) => ({
  "@type": "ListItem",
  position: index + 1,
  name: item.name,
  item: createAbsoluteUrl(item.path),
}))

export function createBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: createBreadcrumbItems(items),
  }
}

export function createArtworkJsonLd({
  collectionName,
  imagePath,
  slug,
  story,
  title,
}: {
  collectionName: string
  imagePath: string
  slug: string
  story: string
  title: string
}) {
  const pageUrl = createAbsoluteUrl(`/artwork/${slug}`)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VisualArtwork",
        "@id": `${pageUrl}#artwork`,
        name: title,
        description: story,
        artform: "Digital art",
        artMedium: "AI-assisted digital art with human post-production",
        creator: {
          "@id": `${productionUrl}/#artist`,
        },
        isPartOf: {
          "@type": "CreativeWorkSeries",
          name: collectionName,
          url: createAbsoluteUrl("/collections"),
        },
        image: {
          "@id": `${pageUrl}#preview`,
        },
        url: pageUrl,
      },
      {
        "@type": "ImageObject",
        "@id": `${pageUrl}#preview`,
        contentUrl: createAbsoluteUrl(imagePath),
        representativeOfPage: true,
        caption: `${title} — protected preview from ${collectionName}`,
        creditText: "KOZAK//SYNTH · David Kozák",
        creator: {
          "@id": `${productionUrl}/#artist`,
        },
        license: createAbsoluteUrl("/licensing"),
        acquireLicensePage: createAbsoluteUrl("/licensing"),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: createBreadcrumbItems([
          { name: siteName, path: "/" },
          { name: "Collections", path: "/collections" },
          { name: title, path: `/artwork/${slug}` },
        ]),
      },
    ],
  }
}

export function createSeoMetadata({
  description,
  keywords = [],
  imagePath = socialImage.path,
  imageAlt,
  path = "/",
  title,
}: {
  description: string
  keywords?: string[]
  imagePath?: string
  imageAlt?: string
  path?: string
  title?: string
}): Metadata {
  const canonical = createAbsoluteUrl(path)
  const metadataTitle = title ? `${title} | ${siteName}` : siteName
  const usesDefaultSocialImage = imagePath === socialImage.path
  const resolvedImageAlt = imageAlt ?? (usesDefaultSocialImage ? socialImage.alt : metadataTitle)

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
          url: createAbsoluteUrl(imagePath),
          ...(usesDefaultSocialImage ? { width: socialImage.width, height: socialImage.height } : {}),
          alt: resolvedImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description,
      creator: twitterCreator,
      images: [{ url: createAbsoluteUrl(imagePath), alt: resolvedImageAlt }],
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
