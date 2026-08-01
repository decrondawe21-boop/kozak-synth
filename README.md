# KOZAK//SYNTH

International digital-art storefront operated by **David Kozák International, s.r.o.**

## Canonical application

The only production storefront is:

```text
vzor/silver-main
```

It is the current Once UI implementation with five collections and 30 artworks. Root-level npm commands delegate to this application and run a canonical-target guard first.

The older root Next.js application remains available only as a preserved prototype through explicit `legacy:*` commands. It is not the deployment target.

## Local development

Requirements: Node.js 20.9+ and npm.

```powershell
npm --prefix vzor\silver-main install
Copy-Item vzor\silver-main\.env.example vzor\silver-main\.env.local
npm run dev
```

Open `http://localhost:3000`.

Useful commands from the repository root:

```powershell
npm run verify
npm run lint
npm run build
npm run dev
```

Preserved prototype commands:

```powershell
npm run legacy:dev
npm run legacy:build
```

## Current catalogue

| No. | Collection | Release state | Public works |
|---:|---|---|---:|
| 01 | THE WAY BACK | Concept masters; final release exports pending | 6 |
| 02 | ANIMALIA//CORE | Master record supplied; binaries must be validated before sale | 6 |
| 03 | RELICS//OF//RETURN | Release preparation; final masters pending | 6 |
| 04 | ASTRA//MYTHICA | Master record supplied; binaries must be validated before sale | 6 |
| 05 | TEMNÁ//BALADA | Release preparation; final masters pending | 6 |

Only permanently watermarked previews and approved public collection records belong in `public`. `SALE_MASTERS` and clean source images must remain outside every deployment.

## Release source of truth

The machine-readable release registry is:

```text
vzor/silver-main/content/release-registry.json
```

It owns collection order, artwork slugs, display metadata, preview paths, fingerprint scope, release status and commercial release gates. Prices, edition sizes and licence IDs intentionally remain unset until approved by the operator.

Validation fails when:

- the registry does not contain exactly five collections and 30 unique works;
- a preview or certificate template is missing;
- a public path references a sale master;
- a SHA-256 value is malformed;
- an artwork is marked available while sales are disabled;
- sales are enabled without price, edition size, licence and cleared decisions.

## Domains

- Canonical: `https://synth.david-kozak.com`
- Redirect: `https://art.dk-i.cz`
- Reserved: `d-international.eu`

The canonical URL comes from `NEXT_PUBLIC_SITE_URL`; a future domain change requires only an environment update and redeploy.

## Deployment

For Vercel, set the project **Root Directory** to `vzor/silver-main`. Do not configure a second project for the preserved root prototype. See [DEPLOYMENT.md](./DEPLOYMENT.md).

## Production boundary

The storefront is a catalogue and protected-preview experience. Production sales must remain disabled until final master binaries, licences, editions, prices, legal/tax review, payment-provider approval, private storage and signed delivery are complete.

See [OPEN-ITEMS.md](./OPEN-ITEMS.md) for the release checklist and [ARTWORK-PROTECTION.md](./ARTWORK-PROTECTION.md) for the preview protection model.
