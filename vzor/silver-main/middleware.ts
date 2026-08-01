import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const primaryOrigin = (process.env.NEXT_PUBLIC_SITE_URL || "https://synth.david-kozak.com").replace(/\/$/, "")
const redirectHosts = (process.env.NEXT_PUBLIC_REDIRECT_HOSTS || "art.dk-i.cz")
  .split(",")
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean)

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase()
  if (!redirectHosts.includes(host)) return NextResponse.next()

  const destination = new URL(`${request.nextUrl.pathname}${request.nextUrl.search}`, primaryOrigin)
  return NextResponse.redirect(destination, 308)
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|icon.svg).*)"],
}
