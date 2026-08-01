# Artwork protection policy

## Technical limit

No website can prevent a person from photographing a screen or using an operating-system screenshot tool. Browser code runs after pixels have been delivered to the device. KOZAK//SYNTH must describe these controls as deterrence and source protection, never as screenshot-proof DRM.

## Public previews

- Only reduced preview derivatives may exist under `public/art` and `public/artworks`.
- Every public WebP has a permanent repeated watermark baked into its pixels.
- The interface adds a second watermark layer with the artwork slug and fingerprint fragment.
- Images disable ordinary dragging, context-menu saving and touch callouts.
- Print styles replace artwork with a protection notice.
- Image responses use `Cross-Origin-Resource-Policy: same-origin` and `X-Robots-Tag: noimageindex, noarchive`.
- The site cannot be embedded in an iframe.

Run `npm run protect:previews` after regenerating any preview. The command is idempotent and records protected output hashes in `.preview-protection-manifest.json`.

## Non-public sources and masters

- Clean preview sources are kept locally in `private/preview-sources` and excluded from Git.
- Final 6,000+ px masters must never be placed in `public`, committed to a public repository or bundled into the application.
- Production masters belong in private object storage with server-side encryption and access logging.
- A verified paid order should receive a short-lived, single-purpose signed URL.
- Download responses should use private caching, expiry, rate limits and order-specific audit records.
- Consider buyer-specific forensic watermarking for delivered collector copies. This is an additional deterrent, not a substitute for contractual licensing.

## Operational checks

Before deployment, inspect the build artifact and hosting bucket to confirm that no clean preview source or release master is present. Search for image files larger than the approved public-preview ceiling and compare all public WebP hashes against `.preview-protection-manifest.json`.
