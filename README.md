# ÉTS+ website

The ÉTS+ product page and privacy policy, at https://ets.synocti.ca. Plain HTML and one CSS file, served by GitHub Pages straight from `main`. There's no build step: a push to `main` is a deploy.

| Page | Address | File |
|---|---|---|
| Product (French) | `/` | `index.html` |
| Product (English) | `/en/` | `en/index.html` |
| Privacy (French) | `/confidentialite/` | `confidentialite/index.html` |
| Privacy (English) | `/en/privacy/` | `en/privacy/index.html` |

The style follows synocti.ca: a 12-column grid, Red Hat type, thin rules and the app's red as the only accent. The privacy pages use the same layout as synocti.ca's legal pages.

## Editing

- French and English are separate files. Change both.
- The product pages are indexed and listed in `sitemap.xml`. The privacy pages carry `noindex`; don't add them to the sitemap.
- When ÉTS+ goes live on the App Store, replace `<span class="mono muted">App Store, bientôt</span>` (and `App Store, coming soon` in English) with `<a class="arrow-link" href="https://apps.apple.com/ca/app/id6843851250">Télécharger sur l'App Store</a>` (English: `Download on the App Store`).
- Share cards `img/og-fr.png` and `img/og-en.png` come from `og/card.html`. To re-render them, run `og/render.sh` from inside `og/` (it needs Playwright's headless Chrome).
- `videos/suivi-de-trajet.mp4` is the trip-tracking video given to Google Play for the foreground location permission. Keep its address unchanged.

## Hosting

GitHub Pages: Settings → Pages → Deploy from a branch → `main`, root folder. The `CNAME` file sets the custom domain to `ets.synocti.ca`. `.nojekyll` makes Pages serve the files as they are.

Cloudflare DNS for `synocti.ca`:

- `ets`: CNAME to `ets-plus.github.io`, **DNS only** (grey cloud), so GitHub can issue and renew the certificate.
- `ets-plus-privacy`: the old privacy address, still used by older store listings. It's an AAAA record to `100::`, **proxied**, with a Cloudflare redirect rule (301):
  - path starts with `/videos/` → `https://ets.synocti.ca` + the same path
  - everything else → `https://ets.synocti.ca/confidentialite/`

The privacy policy URL in the stores: `https://ets.synocti.ca/confidentialite/`.
