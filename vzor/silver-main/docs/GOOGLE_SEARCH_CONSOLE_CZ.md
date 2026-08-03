# Google Search Console — KOZAK//SYNTH

## 1. Doporučené ověření vlastnictví

V Google Search Console založ **Domain property** `david-kozak.com`. Tento typ zahrne HTTPS i všechny subdomény, tedy také `synth.david-kozak.com`.

1. V Search Console zvol **Add property → Domain**.
2. Zadej `david-kozak.com` bez protokolu a bez cesty.
3. Google zobrazí TXT hodnotu ve tvaru `google-site-verification=…`.
4. Přidej ji v DNS správě Webglobe k doméně `david-kozak.com` jako TXT záznam.
5. Po ověření TXT záznam nemaž. Google jeho přítomnost pravidelně kontroluje.

Pro přesně oddělená data obchodu lze navíc přidat URL-prefix property `https://synth.david-kozak.com/`. Pokud místo DNS použiješ HTML meta ověření, vlož pouze obsah ověřovacího tokenu do produkční proměnné:

```env
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=SEM_PATRI_TOKEN_BEZ_META_TAGU
```

Potom proveď nový deployment. DNS ověření je odolnější vůči změnám aplikace.

Oficiální postup: <https://support.google.com/webmasters/answer/9008080>

## 2. Sitemap a robots

Po nasazení ověř v anonymním okně:

- <https://synth.david-kozak.com/robots.txt>
- <https://synth.david-kozak.com/sitemap.xml>
- <https://synth.david-kozak.com/brand/kozak-synth-og.png>

Do Search Console odešli jedinou sitemapu:

```text
https://synth.david-kozak.com/sitemap.xml
```

Sitemap obsahuje všechny kanonické veřejné stránky, 30 detailů děl a absolutní URL chráněných náhledů pro Google Images. Checkout, administrace a přihlášení používají `noindex`; API je v `robots.txt` zakázané. Žádná z těchto neveřejných rout není v sitemapě.

Oficiální pravidla sitemap: <https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap>

## 3. První indexace

V nástroji **URL Inspection** postupně otestuj a požádej o indexaci:

1. `https://synth.david-kozak.com/`
2. `https://synth.david-kozak.com/collections`
3. `https://synth.david-kozak.com/licensing`
4. `https://synth.david-kozak.com/about`
5. jeden reprezentativní detail, například `https://synth.david-kozak.com/artwork/exit-light`

Zbytek Google získá z interních odkazů a sitemap. Opakované ruční odesílání všech 30 děl není nutné.

## 4. Strukturovaná data a obrázky

Domovská stránka publikuje `WebSite`, `Organization` a `Person`. Kolekce publikuje `CollectionPage`, `ItemList` a breadcrumbs. Každý detail díla publikuje `VisualArtwork`, `ImageObject` s licenčními odkazy a `BreadcrumbList`.

Po deploymentu otestuj:

- Rich Results Test: <https://search.google.com/test/rich-results>
- Schema Markup Validator: <https://validator.schema.org/>
- Google Images licence metadata: <https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata>

Strukturovaná data pomáhají Googlu obsah pochopit, ale nezaručují konkrétní rich result.

## 5. Co sledovat po spuštění

- **Page indexing:** kanonické stránky musí být indexovatelné; `/checkout`, `/login`, `/dashboard` a `/api/` mají zůstat mimo index.
- **Sitemaps:** stav `Success` a postupný růst objevených URL.
- **Performance:** dotazy, země, zařízení, CTR a stránky s impresí.
- **Core Web Vitals:** zejména LCP domovské stránky a detailů děl.
- **Enhancements / rich results:** chyby strukturovaných dat a licence obrázků.
- **Manual actions a Security issues:** musí zůstat bez nálezu.

Přesměrovací doména `art.dk-i.cz` má pouze posílat návštěvníky na hlavní kanonickou doménu. Samostatnou sitemapu pro ni neodesílej. `d-international.eu` zůstává rezervní.
