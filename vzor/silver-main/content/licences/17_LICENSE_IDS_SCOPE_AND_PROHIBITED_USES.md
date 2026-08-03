# Licence IDs, versions, scope and prohibited uses

## 1. Identifier model

These identifiers are separate and must never be merged:

| Field | Purpose | Example |
|---|---|---|
| `licence_type_id` | Stable machine-readable licence type | `personal` |
| `licence_id` | Immutable legal text and version accepted by buyer | `KS-LIC-PERSONAL-v1.0.0` |
| `edition_id` | Numbered issuance for one artwork and tier | `P-014/100` |
| `certificate_id` | Unique proof of one completed order/licence issuance | `KS-CERT-2026-000014` |

### Active licence IDs

| Tier | Type ID | Licence ID | Edition pattern |
|---|---|---|---|
| Personal / Collector | `personal` | `KS-LIC-PERSONAL-v1.0.0` | `P-001/100`–`P-100/100` |
| Commercial | `commercial` | `KS-LIC-COMMERCIAL-v1.0.0` | `C-001/025`–`C-025/025` |
| Extended Commercial | `extended_commercial` | `KS-LIC-EXTENDED-v1.0.0` | `X-001/005`–`X-005/005` |

All tiers also incorporate `KS-LIC-COMMON-v1.0.0`.

## 2. Versioning

- Licence text accepted by a buyer is immutable and remains attached to that order forever.
- A changed legal text receives a new semantic version and a new `licence_id`; previous certificates are not silently migrated.
- `MAJOR`: material removal or restructuring of rights.
- `MINOR`: new permitted use, tier feature or changed commercial limit.
- `PATCH`: clarification or correction that does not intentionally change scope.
- Checkout stores both the exact IDs and a snapshot/hash of the accepted documents.

## 3. Personal scope — `KS-LIC-PERSONAL-v1.0.0`

Licensed to one natural person only.

Permitted:

- private storage on owned devices and one private backup;
- personal wallpaper and screen display;
- up to three physical prints for private, non-commercial display;
- one flattened social-media derivative, maximum 2000 px on the long edge, on a personal non-commercial profile, with reasonable attribution.

Not permitted under Personal:

- business, professional, client, advertising or monetized use;
- fundraising, merchandise, product packaging or sale of prints;
- use by a company, organization, employer or commercial social profile.

## 4. Commercial scope — `KS-LIC-COMMERCIAL-v1.0.0`

Licensed to one person/legal entity for its own brand, or one end-client project named in the certificate.

Permitted:

- company website, social channels, newsletters and presentations;
- organic and paid advertising;
- editorial, campaign, event, album or podcast artwork;
- packaging and finished merchandise;
- no digital impression cap;
- maximum 5,000 physical End Product units per Asset.

Commercial does not cover multiple unrelated clients, multiple unrelated product lines, application/game embedding, film or television distribution, more than 5,000 physical units or source/template distribution.

## 5. Extended Commercial scope — `KS-LIC-EXTENDED-v1.0.0`

Licensed to one legal entity and its owned brands, or one named end client.

Permitted:

- every Commercial use;
- multiple campaigns and product lines of the same licensee;
- applications and games as a non-extractable visual element;
- film, video, streaming, broadcast, stage and event media;
- maximum 50,000 physical End Product units per Asset;
- no digital audience or advertising-impression cap.

Extended remains non-exclusive and does not cover multiple unrelated agency clients, more than one named end client or more than 50,000 physical units. Those uses require a signed Custom Licence.

## 6. Prohibited uses — every tier

| ID | Prohibited use |
|---|---|
| `PU-01` | Selling, gifting, sharing or redistributing the Master or a substantially equivalent standalone file |
| `PU-02` | Uploading the Asset as stock, a template, source file, wallpaper pack, media library or standalone download |
| `PU-03` | Supplying layered/editable files or otherwise allowing extraction of the Asset from an End Product |
| `PU-04` | Logo, trademark, service-mark, business-identifier or registered-design use |
| `PU-05` | NFT minting, tokenization or blockchain-collectible use |
| `PU-06` | AI/ML training, fine-tuning, benchmarking, dataset creation or model building |
| `PU-07` | False authorship, exclusive ownership, guaranteed uniqueness or endorsement claims |
| `PU-08` | Unlawful, deceptive, defamatory, hateful or rights-infringing use |
| `PU-09` | Identifying a depicted fictional person as a real person |
| `PU-10` | Removing or falsifying certificate provenance, edition, hash, buyer or transaction data |
| `PU-11` | Sharing the licence across affiliates, clients or third parties not expressly named/permitted |
| `PU-12` | Exceeding the client, campaign, product-line, audience or physical-unit limits of the purchased tier |

## 7. Required checkout and database values

Every paid order must persist:

`licence_type_id`, `licence_id`, `common_terms_id`, `edition_id`, `certificate_id`, `terms_accepted_at`, `terms_document_sha256`, `product_id`, `master_sha256`, `licensee_name`, `named_end_client`, `order_id` and payment evidence.

The product page may show friendly names, but invoices, certificates, admin records and webhooks use these exact immutable identifiers.
