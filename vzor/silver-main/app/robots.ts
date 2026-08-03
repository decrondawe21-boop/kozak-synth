import type { MetadataRoute } from "next"
import { createAbsoluteUrl, getSiteUrl } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/brand/", "/collections/"],
        disallow: ["/api/"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/brand/", "/collections/"],
        disallow: ["/api/"],
      },
    ],
    sitemap: createAbsoluteUrl("/sitemap.xml"),
    host: new URL(getSiteUrl()).host,
  }
}
