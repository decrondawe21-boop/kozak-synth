import Link from "next/link";
import { ArtVisual } from "./art-visual";
import { getCollection, type Artwork } from "@/lib/artworks";
import { formatEur } from "@/lib/config";

export function ArtCard({ artwork, large = false }: { artwork: Artwork; large?: boolean }) {
  const unavailableLabel = artwork.productionStatus === "concept" ? "CONCEPT" : "EDITION PENDING";
  return (
    <Link href={`/artwork/${artwork.slug}`} className={`art-card ${large ? "large" : ""}`}>
      <ArtVisual artwork={artwork} />
      <div className="card-meta">
        <div><span>{getCollection(artwork.collection).name}</span><h3>{artwork.title}</h3></div>
        <div className="price">{artwork.available ? <><span>FROM</span>{formatEur(19)}</> : <><span>STATUS</span>{unavailableLabel}</>}</div>
      </div>
    </Link>
  );
}
