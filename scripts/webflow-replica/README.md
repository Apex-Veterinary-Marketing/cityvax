# Webflow replica tooling (CityVAX)

This site is an exact replica of the client's live Webflow build (cityvax.com,
Webflow site 6409086089c2917eea8f0b76). These scripts port live pages.

Styles: cityvax.com serves ONE shared stylesheet. Its framework part (normalize +
`.w-*` widgets) is `public/css/webflow.css`, served unchanged; the site part
(everything from `:root{…}` on) becomes `src/styles/site-webflow.css`:

1. Download the live `*.shared.*.min.css` (linked in every page's `<head>`), split
   it at `:root{`, prettify the site part (`npx prettier --parser css`).
2. `node scripts/webflow-replica/convert-css.mjs site.pretty.css site.conv.css extra-tokens.txt`
   — colors → tokens (Tier 1 = the stylesheet's own `:root`, i.e. the Webflow Base
   collection; other literals → `--wf-<hex>`, listed in extra-tokens.txt for
   tokens.css), durations/easings → `--motion-*`, `#w-node-*` ids → `.w-node-*`
   classes, CDN images → `/images/site/<file>` (download them).
3. Replace `src/styles/site-webflow.css` with the output, keeping its first-line comment.

Markup:

- `node scripts/webflow-replica/port.mjs page.html content --stop=page-header,call-to-action-section`
  prints a live page's content as Astro markup (images local, Webflow-only attributes
  and off CMS conditions dropped, lightbox JSON → `data-lightbox`, tel:/mailto: and the
  display phone number → `{tel}` / `{mailto}` / `{site.phoneNumber}`). Use the RAW
  output — don't run it through Prettier: Astro drops the line breaks Prettier adds
  between text and inline links, which removes real spaces.
- `clean.mjs` makes a downloaded page readable (drops hidden elements and scripts).
- `compare-harness.js` is the side-by-side layout diff used to verify pages in Chrome.
- `image-map.json` maps every downloaded file name to its Webflow CDN URL.

Shared sections are components: `WfPageHeader`, `WfCtaSection`, `WfLocationSection`;
`WebflowInteractions.astro` replaces webflow.js/IX2 (entrances, lightbox, forms).
