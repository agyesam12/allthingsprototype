# ALL THINGS YOU — Website template

Static, dependency-free multi-page site. Open `index.html` in a browser to preview.

```
index.html             Home: hero, service previews, process summary, about teaser, values, top FAQs
services.html          Each category in detail (anchors: #fashion #home #beauty #baby #gifts)
how-it-works.html      Six-step timeline, what a quotation includes, delivery vs collection
about.html             Story, vision & mission, brand promise, values, who we serve
faq.html               FAQs grouped by topic, with a sticky topic menu
contact.html           Contact cards + the request form (#request)
assets/css/styles.css  design tokens at the top (colours, type scale, spacing)
assets/js/main.js      nav, scroll effects, form validation, WhatsApp handoff
```

The header and footer are repeated on every page. If you change one, update all six.

Links such as `contact.html?category=beauty#request` open the form with that category pre-selected
(values: `fashion`, `home`, `beauty`, `baby`, `gifts`, `other`).

## Before launch

| What | Where |
|---|---|
| Replace placeholder photos (all marked `PLACEHOLDER IMAGE`) | All pages. Put files in `assets/images/` and update `src` + `alt` |
| Social media links (currently `#`) | Footer on every page, "Get in touch" |
| Email address (none yet) | Footer on every page + `contact.html` contact cards |
| Domain + share image | `<meta property="og:…">` in `<head>` |
| Confirm FAQ answers + About story with the client | `faq.html`, `index.html`, `about.html` |
| WhatsApp number | `CONFIG.whatsappNumber` in `main.js` and the `wa.me` / `tel:` links on every page |

Recommended image sizes: hero 900×1150, service cards 800×1000 (shown at 4:3), about 1000×1100, CTA background 1800×900. Export as WebP/JPEG under ~250 KB.

## Brand system

- **Colours:** black `#141210`, cream `#FBF7F0`, champagne `#F3E6CF`, gold `#C9A24B`.
  Gold text on light backgrounds uses `--gold-deep #7A5C1E` to meet WCAG AA contrast.
- **Type:** Cormorant Garamond (headings), Jost (body). Body text scales from 16px to 18px. H1 scales from 46px to 84px.
"# allthingsprototype" 
