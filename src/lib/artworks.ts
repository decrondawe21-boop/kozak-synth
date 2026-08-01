export type CollectionId = "the-way-back" | "after-system" | "emerald-signal" | "animalia-core";
export type LicenseId = "personal" | "commercial" | "extended";

export type Artwork = {
  slug: string;
  title: string;
  collection: CollectionId;
  edition: string;
  story: string;
  dimensions: string;
  format: string;
  fingerprint: string;
  available: boolean;
  image?: string;
  productionStatus: "concept" | "release-ready";
  creationNote: string;
  accent: number;
  featured?: boolean;
};

export const licenses = [
  { id: "personal" as const, name: "Personal / Collector", price: 19, summary: "Personal display, screens and non-commercial prints." },
  { id: "commercial" as const, name: "Commercial", price: 59, summary: "One business or campaign, up to 50,000 impressions." },
  { id: "extended" as const, name: "Extended commercial", price: 179, summary: "Broader commercial use, up to 500,000 impressions." },
];

export const collections = [
  {
    id: "the-way-back" as const,
    number: "01",
    name: "THE WAY BACK",
    short: "An autobiographical cycle of release, reintegration and finding purpose.",
    description: "THE WAY BACK is an autobiographical visual cycle inspired by David Kozák’s lived experience of imprisonment, release, reintegration and the later creation of REST||ART INTEGRACE. The anonymous fictional figure keeps the cycle personal without turning it into a literal portrait.",
  },
  {
    id: "after-system" as const,
    number: "02",
    name: "AFTER SYSTEM",
    short: "Human presence inside institutions, grids and invisible records.",
    description: "Anonymous figures and architectural systems hold a quiet tension between assigned identity and the stubborn urge to exist beyond it.",
  },
  {
    id: "emerald-signal" as const,
    number: "03",
    name: "EMERALD SIGNAL",
    short: "High-detail abstractions in black, emerald and muted gold.",
    description: "Six visual frequencies move from origin to continuum—organic structures engineered for collecting, interiors and considered commercial use.",
  },
  {
    id: "animalia-core" as const,
    number: "04",
    name: "ANIMALIA//CORE",
    short: "Instinct, rebuilt.",
    description: "Six mechanical animals translate pulse, vision, adaptation, renewal, endurance and belonging into a friendly synthetic anatomy of powder blue, brass, leather, cyan energy and translucent colour.",
  },
];

const source: Array<[string, string, CollectionId, string]> = [
  ["exit-light", "Exit Light", "the-way-back", "The first step out of an institutional environment: crossing a physical threshold before the future has taken shape."],
  ["open-gate", "Open Gate", "the-way-back", "Physical freedom arrives not as an ending, but as the uncertain beginning of a road that must still be chosen."],
  ["first-morning", "First Morning", "the-way-back", "The first ordinary morning returns dignity to the smallest rituals: a table, a cup, a window and unstructured time."],
  ["between-names", "Between Names", "the-way-back", "At a city stop, identity waits between a past assigned by institutions and a future that has not yet found its name."],
  ["root-through-concrete", "Root Through Concrete", "the-way-back", "A new existence is built through resistance and constraint—persistence without the promise of easy optimism."],
  ["homeward", "Homeward", "the-way-back", "The road leads back into an inhabited world and toward a sense of purpose from which REST||ART INTEGRACE would later emerge."],
  ["assigned-number", "Assigned Number", "after-system", "A human silhouette persists behind the clean certainty of a code."],
  ["the-waiting-room", "The Waiting Room", "after-system", "Time is processed in rows, while a door emits an unauthorized glow."],
  ["system-error", "System Error", "after-system", "The fault in the structure is also the first route out."],
  ["invisible-record", "Invisible Record", "after-system", "A life exceeds the fields designed to contain it."],
  ["permission-to-exist", "Permission to Exist", "after-system", "A stamped void asks who was ever authorized to authorize being."],
  ["outside-the-grid", "Outside the Grid", "after-system", "Geometry ends. Breath and horizon begin."],
  ["signal-i-origin", "Signal I — Origin", "emerald-signal", "A first pulse gathers itself from mineral darkness."],
  ["signal-ii-fracture", "Signal II — Fracture", "emerald-signal", "Energy finds a new grammar along the broken edge."],
  ["signal-iii-pulse", "Signal III — Pulse", "emerald-signal", "A living frequency expands through engineered silence."],
  ["signal-iv-ascent", "Signal IV — Ascent", "emerald-signal", "Fine gold vectors lift an organic emerald mass."],
  ["signal-v-alignment", "Signal V — Alignment", "emerald-signal", "Independent fields meet without losing their shape."],
  ["signal-vi-continuum", "Signal VI — Continuum", "emerald-signal", "The signal leaves the frame and continues in the observer."],
  ["pulse", "PULSE", "animalia-core", "Energy and the decision to keep moving, embodied by a mechanical hummingbird."],
  ["vision", "VISION", "animalia-core", "Seeing clearly before acting, embodied by a mechanical owl."],
  ["adaptation", "ADAPTATION", "animalia-core", "Intelligence, flexibility and survival, embodied by a mechanical fox."],
  ["renewal", "RENEWAL", "animalia-core", "Regrowth after loss, embodied by a mechanical stag."],
  ["endurance", "ENDURANCE", "animalia-core", "Continuing across distance and time, embodied by a mechanical sea turtle."],
  ["belonging", "BELONGING", "animalia-core", "Strength through connection, embodied by a mechanical wolf."],
];

const wayBackConcepts: Record<string, { dimensions: string; fingerprint: string }> = {
  "exit-light": { dimensions: "1003 × 1568 px", fingerprint: "sha256:7cb6b1b8856e4995e0454a4841c1a8acdc0287e205450cae826f053c39fa6e62" },
  "open-gate": { dimensions: "1004 × 1567 px", fingerprint: "sha256:4899234c2a81cb01ce00c6ca7b38f80250d624e4dec1de0c9bc8d8ad50adc19a" },
  "first-morning": { dimensions: "1003 × 1568 px", fingerprint: "sha256:2861eed7378f0c175d0d84b5875496c28fb1efc112ebb2ada4d68e887bfa9e5b" },
  "between-names": { dimensions: "1122 × 1402 px", fingerprint: "sha256:1a6f0e8f11e392c40687112b7dae7b00a1265c7c2e8eacb1f49a0e0554906e05" },
  "root-through-concrete": { dimensions: "973 × 1617 px", fingerprint: "sha256:b422818e9c29242e88afeab8bc6337c4e3413961b9b0ad49b07ba4d9976af1da" },
  "homeward": { dimensions: "992 × 1586 px", fingerprint: "sha256:a77ce903655eb6c71b98bd933df2c03c879900e288079735ff014179a5da6d5a" },
};

const animaliaCoreMasters: Record<string, { dimensions: string; fingerprint: string }> = {
  pulse: { dimensions: "8188 × 4572 px", fingerprint: "sha256:727f7db1e9f3b2d4447bd6b6f0f1afc8aebe131d9cd48a229542cd3db84d47ab" },
  vision: { dimensions: "6712 × 3748 px", fingerprint: "sha256:2b92cc5b2e0b50873ab18d961b1bf90163f2ad2c246016176e3dd581a67f3b3c" },
  adaptation: { dimensions: "6692 × 3760 px", fingerprint: "sha256:3521f658a96488c7c6d97cd2cdaba1f4b706cbf0746531671de3158c587dc5f5" },
  renewal: { dimensions: "6688 × 3764 px", fingerprint: "sha256:b785efad5aab4c08c3476375d8cbd2e0789184766402b1655b022e0a404d2071" },
  endurance: { dimensions: "6644 × 3788 px", fingerprint: "sha256:2b49d2b73c245950edad3ed6a9c7065684d9128599d9bb1d038b968dfe474d90" },
  belonging: { dimensions: "6708 × 3752 px", fingerprint: "sha256:b61c0c143412df18901849b88ad36a60d36bab26602b876983b3b9de221ee574" },
};

export const artworks: Artwork[] = source.map(([slug, title, collection, story], index) => {
  const concept = collection === "the-way-back" ? wayBackConcepts[slug] : undefined;
  const animaliaMaster = collection === "animalia-core" ? animaliaCoreMasters[slug] : undefined;
  return {
  slug, title, collection, story,
  edition: concept ? "MASTER CONCEPT 01 · 2026" : animaliaMaster ? "EDITION SIZE PENDING · 2026" : index % 6 === 0 ? "1 / 1 EXCLUSIVE" : "OPEN EDITION · 2026",
  dimensions: concept?.dimensions || animaliaMaster?.dimensions || (index % 3 === 0 ? "7200 × 4800 px" : "6000 × 7500 px"),
  format: "PNG · sRGB",
  fingerprint: concept?.fingerprint || animaliaMaster?.fingerprint || `sha256:${(slug.replaceAll("-", "") + "0".repeat(64)).slice(0, 64)}`,
  available: !concept && !animaliaMaster,
  image: concept ? `/artworks/the-way-back/${slug}.webp` : animaliaMaster ? `/artworks/animalia-core/${slug}.webp` : undefined,
  productionStatus: concept ? "concept" : "release-ready",
  creationNote: concept
    ? "Unified prompt system; anonymous fictional figure; AI-assisted concept requiring final retouch, upscale, export normalization and release certificate."
    : animaliaMaster
      ? "AI-generated concept with human direction and collection-level visual references; finished with RealESRGAN 4× super-resolution using cosine-blended overlapping tiles. 6K+ refers to the long edge only."
    : "AI-assisted creation with human direction, selection, compositing, colour and detail work.",
  accent: index,
  featured: [0, 8, 14, 16, 20].includes(index),
}});

export const getArtwork = (slug: string) => artworks.find((item) => item.slug === slug);
export const getCollection = (id: CollectionId) => collections.find((item) => item.id === id)!;
