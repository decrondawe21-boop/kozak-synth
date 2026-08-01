import type { MetadataRoute } from "next"
import { createAbsoluteUrl } from "@/lib/site"
import { synthArtworks } from "@/lib/synth-artworks"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/collections", priority: 0.95 },
    { path: "/about", priority: 0.82 },
    { path: "/process", priority: 0.8 },
    { path: "/purpose", priority: 0.82 },
    { path: "/licensing", priority: 0.84 },
    { path: "/commissions", priority: 0.86 },
    { path: "/faq", priority: 0.7 },
    { path: "/contact", priority: 0.72 },
    { path: "/terms", priority: 0.55 },
    { path: "/privacy", priority: 0.55 },
    { path: "/complaints", priority: 0.55 },
  ]

  const artworkPages = synthArtworks.map((artwork) => ({
    path: `/artwork/${artwork.slug}`,
    priority: 0.68,
  }))

  return [...pages, ...artworkPages].map((page) => ({
    url: createAbsoluteUrl(page.path),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page.priority,
  }))
}
