import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import OnceUiProviders from "@/app/once-ui-providers"
import OnceUiThemeInit from "@/components/once-ui-theme-init"
import SynthContentProtection from "@/components/synth-content-protection"
import {
  createAbsoluteUrl,
  createJsonLd,
  getSiteUrl,
  siteDescription,
  siteKeywords,
  siteName,
  siteConfig,
  socialImage,
  twitterCreator,
} from "@/lib/site"
import { fonts, onceUiTheme } from "@/resources/once-ui.config"
import "@once-ui-system/core/css/styles.css"
import "@once-ui-system/core/css/tokens.css"
import "./globals.css"

const siteUrl = getSiteUrl()
const jsonLd = createJsonLd()
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()

const browserExtensionHydrationGuard = `
(() => {
  const attribute = "fdprocessedid";
  const cleanup = (root) => {
    if (!root) return;
    if (root.nodeType === 1 && root.hasAttribute && root.hasAttribute(attribute)) {
      root.removeAttribute(attribute);
    }
    if (root.querySelectorAll) {
      root.querySelectorAll("[" + attribute + "]").forEach((node) => node.removeAttribute(attribute));
    }
  };

  cleanup(document);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => cleanup(document), { once: true });
  }

  if (typeof MutationObserver === "undefined") return;

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes") {
        cleanup(mutation.target);
      }
      mutation.addedNodes.forEach((node) => cleanup(node));
    }
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: [attribute],
  });

  window.setTimeout(() => observer.disconnect(), 8000);
})();
`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: "David Kozák", url: siteUrl }],
  creator: "David Kozák",
  publisher: siteConfig.operator,
  keywords: siteKeywords,
  category: "digital art",
  classification: "Commercial digital art, licensing and verified editions",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: createAbsoluteUrl("/"),
    languages: {
      en: createAbsoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: createAbsoluteUrl("/"),
    siteName,
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: createAbsoluteUrl(socialImage.path),
        width: socialImage.width,
        height: socialImage.height,
        alt: socialImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    creator: twitterCreator,
    images: [{ url: createAbsoluteUrl(socialImage.path), alt: socialImage.alt }],
  },
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "black-translucent",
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
  other: {
    "theme-color": "#070809",
    "color-scheme": "dark light",
    "og:locale:alternate": "cs_CZ",
    "profile:first_name": "David",
    "profile:last_name": "Kozák",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fonts.primary.variable} ${fonts.secondary.variable} ${fonts.tertiary.variable} ${fonts.code.variable}`}
    >
      <head>
        <OnceUiThemeInit config={onceUiTheme} />
        <Script
          id="browser-extension-hydration-guard"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: browserExtensionHydrationGuard }}
        />
        <script
          id="silver-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <OnceUiProviders><SynthContentProtection />{children}</OnceUiProviders>
      </body>
    </html>
  )
}
