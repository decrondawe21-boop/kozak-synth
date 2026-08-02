# KOZAK//SYNTH deployment contract

## Single deployment target

The production application root is:

```text
vzor/silver-main
```

The repository root contains the npm workspace, shared artwork records, preview tooling and a preserved legacy prototype. Only the canonical storefront is built as the public application.

## Vercel project settings

1. Import the repository once.
2. Keep **Root Directory** at the repository root.
3. Keep the detected framework as Next.js.
4. Use the default install command and `npm run build`.
5. Keep the committed `vercel.json`; it maps Vercel to `vzor/silver-main/.next`.
6. Configure `NEXT_PUBLIC_SITE_URL=https://synth.david-kozak.com`.
7. Configure `NEXT_PUBLIC_REDIRECT_HOSTS=art.dk-i.cz`.
8. Attach `synth.david-kozak.com` as the production domain.
9. Configure `art.dk-i.cz` as a permanent platform redirect to the canonical origin.

The committed output mapping keeps the existing repository-root Vercel project compatible with the nested canonical application. Vercel documents output-directory overrides for monorepo builds: <https://vercel.com/docs/deploy-button/build-settings#output-directory>.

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
