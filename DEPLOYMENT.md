# KOZAK//SYNTH deployment contract

## Single deployment target

The production application root is:

```text
vzor/silver-main
```

The repository root contains shared artwork records, preview tooling and a preserved legacy prototype. It must not be configured as a second public application.

## Vercel project settings

1. Import the repository once.
2. Set **Root Directory** to `vzor/silver-main`.
3. Keep the detected framework as Next.js.
4. Use the package’s default install and build commands.
5. Configure `NEXT_PUBLIC_SITE_URL=https://synth.david-kozak.com`.
6. Configure `NEXT_PUBLIC_REDIRECT_HOSTS=art.dk-i.cz`.
7. Attach `synth.david-kozak.com` as the production domain.
8. Configure `art.dk-i.cz` as a permanent platform redirect to the canonical origin.

Vercel’s current monorepo guidance recommends selecting the application through the project Root Directory setting: <https://vercel.com/docs/monorepos>.

## Required checks

Run from the repository root:

```powershell
npm run verify
npm run lint
npm run build
```

The build runs the release-registry and protected-asset checks before compiling Next.js.

## Public artifact policy

Allowed:

- optimized, permanently watermarked WebP/JPEG previews;
- public collection JSON records;
- public legal and descriptive content.

Forbidden:

- `SALE_MASTERS` directories;
- filenames containing `_SALE_MASTER_`;
- clean high-resolution artwork PNG files;
- private storage credentials, signing secrets or payment secrets.

## Domain portability

Application code must not hard-code the canonical origin. Change `NEXT_PUBLIC_SITE_URL` and redeploy when the primary domain changes. `d-international.eu` remains reserved and unused.
