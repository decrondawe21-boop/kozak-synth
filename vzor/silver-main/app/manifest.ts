import type { MetadataRoute } from "next"
import { siteDescription, siteName, socialImage } from "@/lib/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: siteName,
    short_name: "KOZAK//SYNTH",
    description: siteDescription,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#070809",
    theme_color: "#070809",
    categories: ["art", "shopping", "business"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: socialImage.path,
        sizes: `${socialImage.width}x${socialImage.height}`,
        type: "image/png",
        form_factor: "wide",
      },
    ],
  }
}
