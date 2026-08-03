# Open items before production

Last reviewed: 2 August 2026.

## Completed foundation

- Canonical storefront fixed to `vzor/silver-main`; root npm commands delegate to it.
- Once UI catalogue contains five collections and 30 unique artworks.
- Central release registry is consumed directly by the storefront.
- Protected preview deployment guard rejects public sale masters and artwork PNG masters.
- Canonical URL is environment-driven; `art.dk-i.cz` is recorded as the redirect host.
- Theme tokens now initialize before paint without the broken Once UI inline `ThemeInit` script.
- Hero and collection covers are visible on the first render; the five homepage collection covers preload eagerly.
- Collection carousels use keyboard-operable tabs, decorative thumbnails are hidden from assistive technology and the holographic surface no longer clones semantic content.
- PNG application icons exist at 16, 32, 180, 192 and 512 px, alongside SVG, ICO and a maskable manifest icon.
- The production build and a 390 px mobile smoke test pass without console errors or horizontal overflow.

## Release decisions — blocks every sale

- Approve a EUR price or a per-work pricing rule.
- Approve edition size and edition-number allocation.
- Define licence IDs, versions, personal/commercial scope and prohibited uses.
- Decide whether any work is exclusive and document archive/promotional exceptions.
- Approve certificate wording and issuer-signature method.

These fields remain deliberately unset in `vzor/silver-main/content/release-registry.json`. Do not change `saleEnabled` to `true` until its `requiredDecisions` list is empty.

## Artwork release files

### THE WAY BACK

- Complete final retouch, upscale and normalized sRGB export.
- Compute final master SHA-256 values and replace source fingerprints.
- Keep the autobiographical provenance statement and anonymous-character framing.

### ANIMALIA//CORE

- Locate the six physical `SALE_MASTERS` binaries outside the web repository.
- Re-hash each binary and compare it with the supplied master record.
- Confirm final prompt/tool/edit logs and generation-service commercial terms.

### RELICS//OF//RETURN

- Complete final retouch and 6000 × 7500 px vertical 4:5 exports.
- Normalize sRGB, 8-bit RGB and 300 DPI metadata.
- Compute final master hashes and update the registry from source scope to master scope.

### ASTRA//MYTHICA

- Locate the six physical `SALE_MASTERS` binaries outside the web repository.
- Re-hash each binary against the supplied record.
- Confirm sRGB, 300 DPI and 6000 × 7500 px from the delivered binaries.

### TEMNÁ//BALADA

- Complete final retouch and decide the sale-master dimensions for the vertical 2:3 source compositions.
- Export normalized sRGB, 8-bit RGB masters with final resolution and 300 DPI metadata.
- Compute final master hashes and update the registry from source scope to master scope.

## Legal and company

- Confirm VAT ID/status, telephone, complaint contact and responsible privacy contact.
- Have Czech counsel approve Terms, licence wording, immediate-delivery consent, withdrawal flow, complaint procedure, ADR/CTIA wording and the model withdrawal form.
- Confirm protectable human contribution and commercial-use terms for every AI and post-production service recorded in the production logs.

## Accounting and tax

- Decide VAT/OSS treatment by customer status and country; add VAT evidence and invoice numbering.
- Select authoritative EUR/crypto and crypto/CZK valuation sources and a retention method.
- Define accounting for network fees, provider fees, refunds, failed and underpaid payments.
- Do not publish an impact percentage until accounting has formally defined it.

## Payments and delivery

- Complete payment-provider KYB and verify supported settlement, refunds, sanctions screening and webhook specifications.
- [MoonPay Commerce](https://www.moonpay.com/business/commerce) currently advertises crypto checkout, payment links, headless APIs and webhooks, but its public material does not confirm approval for this specific Czech company. [Production credentials remain unavailable until product approval](https://support.moonpay.com/en/articles/694414-managing-your-api-keys-domains-and-webhooks).
- Do not substitute MoonPay Express Checkout for Commerce: [MoonPay's current general terms](https://www.moonpay.com/cs/legal/terms) explicitly state that Express Checkout is unavailable in the EEA.
- Keep production payments disabled until signed webhook events pass end-to-end testing.
- Store master files only in private object storage with backups and malware scanning.
- Deliver short-lived signed URLs only after an idempotent confirmed-payment event.
- Add monitored transactional email, invoices and support escalation.
- Never place a seed phrase, private key or unrestricted master URL in the app.

## Data and operations

- Choose managed PostgreSQL and add migrations, idempotent event storage and an audit log.
- Protect the admin/import path and define operator recovery procedures.
- Define backup, retention and deletion policies.
- Dependency audit on 1 August 2026 reports three high-severity advisories inherited through Next.js (`postcss` and `sharp`) in both the canonical and preserved legacy trees.
- The currently proposed `npm audit fix --force` would downgrade Next.js to 9.3.3 and must not be applied. Re-check for a compatible upstream Next.js/sharp/postcss resolution before launch.

## Launch configuration

- Set Vercel Root Directory to `vzor/silver-main`.
- Configure production environment variables from the canonical app’s `.env.example`.
- Attach `synth.david-kozak.com` to the production project.
- Configure `art.dk-i.cz` as a permanent 301/308 redirect to the canonical origin.
- Keep `d-international.eu` reserved.
- Run build, mobile/desktop browser QA, checkout sandbox QA and a complete payment-to-download rehearsal before enabling sales.
