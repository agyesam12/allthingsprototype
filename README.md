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

Recommended image sizes: hero slides 1920×1080, page banners 1920×720, service cards 800×1000 (shown at 4:3), about 1000×1100, CTA background 1800×900. Export as WebP/JPEG under ~250 KB (hero slides under ~350 KB). Avoid photos showing other shops' logos.

## Header sliders

- **Home hero** (`index.html`, `.hero-slider`): 4 slides, each an `<article data-slide>` with its own image, headline and buttons. To add a slide, copy an `<article>` and a matching `<button data-slider-dot>`. Only the first slide uses `<h1>`, the rest use `<h2>`, and every slide after the first keeps `aria-hidden="true" inert` in the markup.
- **Inner page banners** (`.page-hero`): 3 decorative background photos each, rotating behind a fixed title.
- **Timing:** `data-interval` on the `[data-slider]` element (ms). Home is 3000, banners 5500.
- **Behaviour:** autoplay pauses on hover, keyboard focus, hidden tabs and when off-screen. There's a pause button, ←/→ keys and swipe on phones. No autoplay or zoom when the visitor's device asks for reduced motion.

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

## Logo files (`assets/images/`)

Generated from the client's `all-youth-logo.jpeg` (kept unchanged as the source):

| File | Use |
|---|---|
| `logo-mark.png` | Bag icon, full colour: header once it turns solid on scroll |
| `logo-mark-light.png` | Bag icon, reversed (cream + gold): header over the photo banners |
| `logo.png` | Full lockup, full colour, transparent background: for light backgrounds, print, documents |
| `logo-light.png` | Full lockup, reversed: footer |
| `favicon-32.png`, `apple-touch-icon.png` | Browser tab and phone home-screen icons |

The header pairs the bag icon with live text set in Montserrat (the logo's typeface), so the name stays sharp and readable at header size.
The reversed versions were made by recolouring the artwork (black → white, dark brown → cream). Swap in official versions if the designer supplies them.
An SVG of the logo would give sharper results at every size.
