"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, CircleHelp, Grid2X2, Info, Layers3, Mail, Scale, ShoppingBag, Sparkles, WandSparkles } from "lucide-react"
import { MatrixFx } from "@once-ui-system/core/components/MatrixFx"
import { SynthGlitch } from "@/components/synth-motion"
import { synthCollections } from "@/lib/synth-artworks"

export default function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const matrixActive = isOpen || isHovered

  useEffect(() => setIsOpen(false), [pathname])

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("pointerdown", closeOutside)
    document.addEventListener("keydown", closeEscape)
    return () => {
      document.removeEventListener("pointerdown", closeOutside)
      document.removeEventListener("keydown", closeEscape)
    }
  }, [])

  return (
    <header className="site-header synth-header" aria-label="Main navigation">
      <MatrixFx
        className="site-header-matrix"
        position="absolute"
        top="0"
        left="0"
        fill
        trigger="manual"
        active={matrixActive}
        colors={["brand-solid-medium", "accent-solid-medium"]}
        size={3}
        spacing={3}
        flicker
        reducedMotion="auto"
      />

      <Link className="synth-wordmark" href="/" aria-label="KOZAK SYNTH home">
        <SynthGlitch>KOZAK<span>//</span>SYNTH</SynthGlitch>
      </Link>

      <div className="header-actions">
        <nav className="mega-nav" aria-label="Site sections">
          <div
            className={`mega-menu ${isOpen ? "is-open" : ""}`}
            ref={menuRef}
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
          >
            <button
              className="mega-trigger"
              type="button"
              aria-expanded={isOpen}
              aria-controls="synth-mega-panel"
              onClick={() => setIsOpen((value) => !value)}
            >
              <Grid2X2 className="mega-trigger-icon" size={17} aria-hidden />
              Menu <span>Explore</span>
              <ChevronDown className="mega-trigger-chevron" size={16} aria-hidden />
            </button>

            <div className="mega-panel" id="synth-mega-panel" aria-label="Main menu">
              <div className="mega-column">
                <span className="mega-label">Collections</span>
                {synthCollections.map((collection) => (
                  <Link
                    className="mega-link"
                    href={`/collections#${collection.id}`}
                    key={collection.id}
                    onClick={() => setIsOpen(false)}
                  >
                    <strong><Layers3 className="mega-link-icon" size={16} aria-hidden />{collection.name}</strong>
                    <span>{collection.tagline}</span>
                  </Link>
                ))}
              </div>

              <div className="mega-column">
                <span className="mega-label">Discover</span>
                <Link className={`mega-link ${pathname === "/collections" ? "is-active" : ""}`} href="/collections">
                  <strong><Sparkles className="mega-link-icon" size={16} aria-hidden />All 30 works</strong>
                  <span>Protected previews and edition status.</span>
                </Link>
                <Link className={`mega-link ${pathname === "/purpose" ? "is-active" : ""}`} href="/purpose">
                  <strong><CircleHelp className="mega-link-icon" size={16} aria-hidden />Purpose</strong>
                  <span>Why commerce can support second chances.</span>
                </Link>
                <Link className={`mega-link ${pathname === "/about" ? "is-active" : ""}`} href="/about">
                  <strong><Info className="mega-link-icon" size={16} aria-hidden />The practice</strong>
                  <span>Human direction, synthesis and verification.</span>
                </Link>
                <Link className={`mega-link ${pathname === "/licensing" ? "is-active" : ""}`} href="/licensing">
                  <strong><Scale className="mega-link-icon" size={16} aria-hidden />Licensing</strong>
                  <span>Personal, commercial and extended rights.</span>
                </Link>
                <Link className={`mega-link ${pathname === "/faq" ? "is-active" : ""}`} href="/faq">
                  <strong><CircleHelp className="mega-link-icon" size={16} aria-hidden />FAQ</strong>
                  <span>Files, certificates, payments and use.</span>
                </Link>
              </div>

              <div className="mega-column mega-column-action">
                <span className="mega-label">Acquire</span>
                <Link className="mega-cta mega-login-cta" href="/collections">
                  <ShoppingBag className="mega-action-icon" size={17} aria-hidden />
                  Enter the archive
                </Link>
                <Link className="mega-mini-link" href="/checkout">Checkout preview</Link>
                <Link className="mega-mini-link" href="/commissions"><WandSparkles size={15} aria-hidden /> Commission a piece</Link>
                <Link className="mega-mini-link" href="/contact"><Mail size={15} aria-hidden /> Contact</Link>
                <span className="mega-label">Operator</span>
                <span className="synth-mega-operator">David Kozák International, s.r.o.<br />Company ID 23143614</span>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
