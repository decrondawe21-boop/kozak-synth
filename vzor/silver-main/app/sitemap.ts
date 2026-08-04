import type { MetadataRoute } from "next"
import { createAbsoluteUrl, socialImage } from "@/lib/site"
import { releaseRegistry, synthArtworks } from "@/lib/synth-artworks"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${releaseRegistry.updatedAt}T00:00:00.000Z`)
  const pages: Array<{
    path: string
    priority: number
    changeFrequency: "weekly" | "monthly" | "yearly"
    images?: string[]
  }> = [
    { path: "/", priority: 1, changeFrequency: "weekly", images: [socialImage.path] },
    { path: "/collections", priority: 0.95, changeFrequency: "weekly", images: synthArtworks.map((artwork) => artwork.image) },
    { path: "/about", priority: 0.82, changeFrequency: "yearly" },
    { path: "/process", priority: 0.8, changeFrequency: "yearly" },
    { path: "/purpose", priority: 0.82, changeFrequency: "yearly" },
    { path: "/licensing", priority: 0.84, changeFrequency: "monthly" },
    { path: "/commissions", priority: 0.86, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.72, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.55, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.55, changeFrequency: "yearly" },
    { path: "/complaints", priority: 0.55, changeFrequency: "yearly" },
  ]

  const artworkPages = synthArtworks.map((artwork) => ({
    url: createAbsoluteUrl(`/artwork/${artwork.slug}`),
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.68,
    images: [createAbsoluteUrl(artwork.image)],
  }))

  const staticPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: createAbsoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    images: page.images?.map((image) => createAbsoluteUrl(image)),
  }))

  return [...staticPages, ...artworkPages]
}
