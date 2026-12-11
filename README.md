# ÉTS+ website

The ÉTS+ product page and privacy policy, at https://ets.synocti.ca. Built with [Astro](https://astro.build) into plain static HTML, with no JavaScript sent to visitors. A push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Pages

| Address | Source |
|---|---|
| `/` and `/en/` | `src/pages/index.astro` and `src/pages/en/index.astro`, both drawn by `src/components/Home.astro` |
| `/confidentialite/` and `/en/privacy/` | `src/pages/confidentialite/index.astro` and `src/pages/en/privacy/index.astro` |

- Every word outside the privacy policy is in `src/i18n/fr.ts` and `src/i18n/en.ts`. `en.ts` has the type of `fr.ts`, so the editor flags a key that's missing or extra in one language.
- The privacy policy is written straight in its two pages, one `<Clause>` per section. The numbers count themselves.
- Store links, the email address and the App Store switch (`APP_STORE_LIVE`) are in `src/site.ts`.
- The style follows synocti.ca: a 12-column grid, Red Hat type, thin rules and the app's red as the only accent. Shared rules are in `src/styles/global.css`; each component styles its own parts.
- The product pages are indexed and listed in `public/sitemap.xml`. The privacy pages carry `noindex`; don't add them to the sitemap.
- Share cards `public/img/og-fr.png` and `og-en.png` come from `og/card.html`. To re-render them, run `og/render.sh` from inside `og/` (it needs Playwright's headless Chrome).
- `public/videos/suivi-de-trajet.mp4` is the trip-tracking video given to Google Play for the foreground location permission. Keep its address unchanged.

## Hosting

GitHub Pages: Settings → Pages → Source: **GitHub Actions**. Custom domain: `ets.synocti.ca`, with **Enforce HTTPS** turned on. The domain `synocti.ca` is verified in the ETS-Plus organization's Pages settings.

Cloudflare DNS for `synocti.ca`:

- `ets`: CNAME to `ets-plus.github.io`, **DNS only** (grey cloud), so GitHub can issue and renew the certificate.
- `ets-plus-privacy`: the old privacy address, still used by older store listings. It's an AAAA record to `100::`, **proxied**, with a Cloudflare redirect rule (301):
  - path starts with `/videos/` → `concat("https://ets.synocti.ca", http.request.uri.path)`
  - everything else → `https://ets.synocti.ca/confidentialite/`

The privacy policy URL in the stores: `https://ets.synocti.ca/confidentialite/`.
