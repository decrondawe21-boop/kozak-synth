import Image from "next/image"
import Link from "next/link"
import ElectricPanel from "@/components/electric-panel"
import { SynthMotionCard } from "@/components/synth-motion"
import { getSynthCollection, type SynthArtwork } from "@/lib/synth-artworks"

const statusLabel = {
  concept: "MASTER CONCEPT",
  available: "AVAILABLE",
  "edition-pending": "MASTER VERIFIED · SALE PENDING",
}

export default function SynthArtCard({ artwork }: { artwork: SynthArtwork }) {
  const collection = getSynthCollection(artwork.collection)
  return (
    <Link className="synth-art-link" href={`/artwork/${artwork.slug}`}>
      <SynthMotionCard>
        <ElectricPanel className="synth-art-card">
        <div className={`synth-art-image protected-preview ${artwork.imageFit === "contain" ? "is-contain" : ""} ${artwork.surface === "dark" ? "is-dark-surface" : ""}`}>
          <Image src={artwork.image} alt={`Protected preview of ${artwork.title}`} fill sizes="(max-width: 720px) 100vw, 33vw" />
          <div className="synth-watermark" aria-hidden="true">KOZAK//SYNTH · PROTECTED PREVIEW</div>
        </div>
        <div className="synth-card-copy">
          <span>{collection.name}</span>
          <h3>{artwork.title}</h3>
          <p>{artwork.story}</p>
          <small>{statusLabel[artwork.status]}</small>
        </div>
        </ElectricPanel>
      </SynthMotionCard>
    </Link>
  )
}
