import path from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const workspaceRoot = path.resolve(projectRoot, "../..")

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: workspaceRoot,
  experimental: {
    optimizeCss: false,
  },
  turbopack: {
    root: workspaceRoot,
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
