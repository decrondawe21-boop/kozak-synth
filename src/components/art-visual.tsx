import Image from "next/image";
import type { Artwork } from "@/lib/artworks";

export function ArtVisual({ artwork, priority = false, className = "" }: { artwork: Artwork; priority?: boolean; className?: string }) {
  const collectionImage = artwork.image || `/art/${artwork.collection}.webp`;
  return (
    <div className={`art-visual protected-art art-${artwork.accent} ${className}`} data-artwork={artwork.slug}>
      <Image
        src={collectionImage}
        alt={`Protected preview of ${artwork.title}`}
        fill
        priority={priority}
        draggable={false}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="art-image"
      />
      <div className="art-shift" />
      <div className="watermark-grid" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => <span key={index}>KOZAK//SYNTH · PROTECTED PREVIEW</span>)}
      </div>
      <span className="watermark">© KOZAK//SYNTH · {artwork.slug.toUpperCase()} · {artwork.fingerprint.slice(7, 15)}</span>
    </div>
  );
}
