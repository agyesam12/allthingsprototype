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
- **Fonts:** Playfair Display (page and section titles), Poppins (card titles, nav, buttons, labels), Roboto (body).
- **Type scale** (matches the FTY website; tokens at the top of `styles.css`):

  | Token | Size | Used for |
  |---|---|---|
  | `--fs-hero` | 60px / 66px (35px / 46px ≤767px) | Home hero headline |
  | `--fs-xl` | 48px (35px ≤767px) | Inner page titles, CTA band |
  | `--fs-h1` | 36px (30px ≤767px) | Section titles |
  | `--fs-h2` / `--fs-h3` | 30px / 24px | Service rows, FAQ groups, brand statement |
  | `--fs-h4` | 18px | Card titles, footer headings |
  | `--fs-h5` | 16px | Lead text, feature titles, FAQ questions |
  | `--fs-body` | 14px / 24px | Body text, buttons (uppercase) |
  | `--fs-sm` / `--fs-xs` | 13px / 12px | Hints and meta / nav, eyebrows (uppercase) |

  Form inputs switch to 16px on phones so iOS Safari doesn't zoom in when a field is tapped.
- **Breakpoints:** 1199px (menu collapses), 991px (columns stack), 767px (mobile type), 575px (single column).
"# allthingsprototype" 
