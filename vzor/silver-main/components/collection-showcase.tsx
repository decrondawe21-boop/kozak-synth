"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { Column, Heading, Row, Text } from "@once-ui-system/core"
import ElectricPanel from "@/components/electric-panel"
import CollectionName from "@/components/collection-name"
import SynthArtCard from "@/components/synth-art-card"
import type { SynthArtwork, SynthCollectionId } from "@/lib/synth-artworks"

type Collection = {
  id: SynthCollectionId
  number: string
  name: string
  tagline: string
  description: string
  recordUrl?: string
}

export default function CollectionShowcase({
  collection,
  artworks,
  reverse = false,
}: {
  collection: Collection
  artworks: SynthArtwork[]
  reverse?: boolean
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = artworks[activeIndex]
  const activePanelId = `${collection.id}-active-work`
  const activeTabId = `${collection.id}-tab-${active.slug}`
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )

  useEffect(() => {
    if (paused || reducedMotion || artworks.length < 2) return
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % artworks.length)
    }, 6200)
    return () => window.clearInterval(timer)
  }, [artworks.length, paused, reducedMotion])

  const select = (index: number) => setActiveIndex((index + artworks.length) % artworks.length)
  const selectAndFocus = (index: number) => {
    const nextIndex = (index + artworks.length) % artworks.length
    select(nextIndex)
    window.requestAnimationFrame(() => {
      document.getElementById(`${collection.id}-tab-${artworks[nextIndex].slug}`)?.focus()
    })
  }

  return (
    <section className={`synth-catalog-section synth-collection-chapter ${reverse ? "is-reverse" : ""}`} id={collection.id}>
      <ElectricPanel className="collection-showcase">
        <div
          className="collection-showcase-stage"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            className={`collection-showcase-visual protected-preview ${active.imageFit === "contain" ? "is-contain" : ""} ${active.surface === "dark" ? "is-dark-surface" : ""}`}
            id={activePanelId}
            role="tabpanel"
            aria-labelledby={activeTabId}
            key={active.slug}
          >
            {active.imageFit === "contain" && (
              <Image
                className="collection-showcase-backdrop"
                src={active.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 920px) 100vw, 62vw"
              />
            )}
            <Image
              className="collection-showcase-art"
              src={active.image}
              alt={`Protected preview of ${active.title}`}
              fill
              priority={collection.number === "01"}
              sizes="(max-width: 920px) 100vw, 62vw"
            />
            <div className="collection-showcase-shade" aria-hidden="true" />
            <span className="collection-showcase-watermark" aria-hidden="true">KOZAK//SYNTH · PROTECTED PREVIEW</span>
          </div>

          <Column className="collection-showcase-copy" gap="16">
            <Text as="p" variant="label-default-s" onBackground="brand-medium">COLLECTION / {collection.number}</Text>
            <Heading as="h2" variant="display-strong-l"><CollectionName name={collection.name} /></Heading>
            <Text as="p" variant="heading-default-l">{collection.tagline}</Text>
            <Text as="p" variant="body-default-m" onBackground="neutral-medium">{collection.description}</Text>
            <div className="collection-active-work">
              <span>{String(activeIndex + 1).padStart(2, "0")} / {String(artworks.length).padStart(2, "0")}</span>
              <strong>{active.title}</strong>
              <p>{active.story}</p>
            </div>
            <Row gap="8" wrap>
              <button className="collection-arrow" type="button" onClick={() => select(activeIndex - 1)} aria-label="Previous artwork">
                <ArrowLeft size={17} />
              </button>
              <button className="collection-arrow" type="button" onClick={() => select(activeIndex + 1)} aria-label="Next artwork">
                <ArrowRight size={17} />
              </button>
              <Link className="collection-open-work" href={`/artwork/${active.slug}`}>
                OPEN WORK <ExternalLink size={15} />
              </Link>
              {collection.recordUrl && (
                <Link className="collection-open-work" href={collection.recordUrl} target="_blank">
                  COLLECTION.JSON <ExternalLink size={15} />
                </Link>
              )}
            </Row>
          </Column>
        </div>

        <div className="collection-thumbnail-row" role="tablist" aria-label={`${collection.name} artworks`}>
          {artworks.map((artwork, index) => (
            <button
              className={`${index === activeIndex ? "is-active" : ""} ${artwork.imageFit === "contain" ? "is-contain" : ""} ${artwork.surface === "dark" ? "is-dark-surface" : ""}`.trim()}
              type="button"
              role="tab"
              id={`${collection.id}-tab-${artwork.slug}`}
              aria-controls={activePanelId}
              aria-selected={index === activeIndex}
              tabIndex={index === activeIndex ? 0 : -1}
              aria-label={`Show ${artwork.title}`}
              onClick={() => select(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") {
                  event.preventDefault()
                  selectAndFocus(index - 1)
                } else if (event.key === "ArrowRight") {
                  event.preventDefault()
                  selectAndFocus(index + 1)
                } else if (event.key === "Home") {
                  event.preventDefault()
                  selectAndFocus(0)
                } else if (event.key === "End") {
                  event.preventDefault()
                  selectAndFocus(artworks.length - 1)
                }
              }}
              key={artwork.slug}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <Image src={artwork.image} alt="" aria-hidden="true" fill sizes="140px" />
              <strong>{artwork.title}</strong>
            </button>
          ))}
        </div>
      </ElectricPanel>

      <div className="collection-chapter-heading">
        <Text as="p" variant="label-default-s" onBackground="brand-medium">COMPLETE SERIES</Text>
        <Heading as="h3" variant="heading-strong-xl">Six works. One continuous signal.</Heading>
      </div>
      <div className="synth-art-grid collection-complete-grid">
        {artworks.map((artwork) => <SynthArtCard artwork={artwork} key={artwork.slug} />)}
      </div>
    </section>
  )
}
