import path from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: projectRoot,
  experimental: {
    optimizeCss: false,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ["**/.playwright-cli/**", "**/output/**"],
      }
    }

    return config
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/profil", destination: "/about", permanent: true },
      { source: "/sluzby", destination: "/commissions", permanent: true },
      { source: "/projekty", destination: "/collections", permanent: true },
      { source: "/kontakt", destination: "/contact", permanent: true },
    ]
  },
}

export default nextConfig
