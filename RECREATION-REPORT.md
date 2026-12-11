# THANOS Technologies — Website Recreation

A React + Vite recreation of **https://www.thanos.in/**. The goal was a faithful copy of the
original site — content, product specifications, imagery, typography and interactions — with only
restrained professional cleanup where the original presentation looked machine-generated.

---

## 1. Result

| Item | Result |
| --- | --- |
| Framework | React 18.3 + Vite 5.4 |
| Pages recreated | 20 original pages + a 404 page |
| Routes | 21 tested routes |
| Original copy and specs | Preserved |
| Local assets | 34 files in `public/assets/` |
| Original fonts | Barlow Condensed, DM Sans, Archivo, IBM Plex Mono (Google Fonts) |
| Production build | Passing |
| Visual QA | 105 page/viewport checks, no overflow, no broken images, no console errors |
| Missing original asset | `favicon.ico` (404 on the original site) |

---

## 2. Pages

### Main pages

| Route | Original page |
| --- | --- |
| `/` | `index.html` |
| `/about` | `about.html` |
| `/technology` | `technology.html` |
| `/products` | `products.html` |
| `/custom-drone-design` | `custom-drone-design.html` |
| `/contract-manufacturing` | `contract-manufacturing.html` |
| `/contact` | `contact.html` |
| `/privacy-policy` | `privacy-policy.html` |

### Product detail pages

| Route | Product |
| --- | --- |
| `/products/uluka-x5` | Uluka-X5 |
| `/products/uluka-x3` | Uluka-X3 |
| `/products/aja` | AJA |
| `/products/fpv-uav1` | Micro FPV - Type 1 |
| `/products/fpv-r2d2` | Micro FPV - Type 2 |
| `/products/gaja-20` | Gaja-20 |
| `/products/gaja-30` | Gaja-30 |
| `/products/syena-h10i` | SYENA-H10i |
| `/products/training-2kg` | ABHYASA Mini |
| `/products/training-35kg` | ABHYASA |
| `/products/hybrid-vtol` | Hybrid VTOL Fixed Wing |
| `/products/thanos-gcs` | THANOS GCS |

Legacy `.html` URLs from the original site redirect to the clean React routes, so old links continue
to work. An unmatched URL renders a styled 404 page.

---

## 3. Content fidelity

- All original headings, paragraphs, product descriptions, specifications, award entries, founder
  quotes, addresses, phone numbers, social links, footer text and privacy copy are preserved.
- Product order and catalogue groupings are preserved: Surveillance, FPV, Logistics / Heavy-Lift,
  Agricultural Spraying, Training, Other.
- SYENA-H10i keeps its DGCA type-certification badge, certificate number
  `T12230000019`, MRP `₹6,25,000 + GST` and the click-to-load product video.
- The home page keeps the original featured platforms (Gaja-30, Uluka-X5, SYENA-H10i), technology
  headings, founder links and service descriptions.
- The footer year is generated dynamically; it currently renders `© 2026`.

---

## 4. Assets

All images and the hero video were downloaded from `www.thanos.in` into `public/assets/`. No images
are hotlinked from the original site, and no stock or AI-generated images were added.

### Asset mapping

| Asset | Used for |
| --- | --- |
| `thanos-logo-white.png` | Header and footer brand; also used as the site icon |
| `hero-loop.mp4` | Home hero video |
| `v11-hero-poster.jpg` | Home hero video poster |
| `gaja-20-authentic.png` | Home solutions, catalogue, Gaja-20 detail |
| `gaja-30-authentic.png` | Home featured platform, catalogue, Gaja-30 detail |
| `uluka-x5-authentic.png` | Home featured platform, catalogue, details, related cards |
| `uluka-x3-authentic.png` | Catalogue and Uluka-X3 detail |
| `aja-authentic.png` | Catalogue and AJA detail |
| `micro-fpv-1-authentic.png` | Catalogue, Micro FPV Type 1 detail, related cards |
| `micro-fpv-2-authentic.png` | Catalogue, Micro FPV Type 2 detail, related cards |
| `syena-h10i-authentic.png` | Home solutions and featured platform, catalogue, details, related cards |
| `training-mini-authentic.png` | Catalogue and ABHYASA Mini detail |
| `training-main-authentic.png` | Catalogue and ABHYASA detail |
| `hybrid-vtol-authentic.png` | Home solutions, catalogue and Hybrid VTOL detail |
| `thanos-gcs-authentic.png` | Catalogue and THANOS GCS detail |
| `v11-tech-software.webp` | Technology 01 |
| `v11-tech-autonomy.webp` | Technology 02 |
| `v11-tech-payloads.webp` | Technology 03 |
| `v11-tech-materials.webp` | Technology 04 |
| `v11-tech-ew.webp` | Technology 05 |
| `high-performance-hybrid-vtol-icy.webp` | Technology 06 |
| `v11-tech-batteries.webp` | Technology 07 |
| `v11-tech-swarm.webp` | Technology 08 |
| `founder-pradeep.png` | About — Pradeep Palelli |
| `founder-prathyush.png` | About — Prathyush Akepati |
| `facility-pic-1.jpg` | About — facility |
| `contact-us-aerial.jpg` | Contact — aerial fleet photograph |
| `custom-design-ai.jpg` | Home — Custom Drone Design card |
| `contract-manufacturing-option-b.png` | Home — Contract Manufacturing card |
| `design-lab-concept.jpg` | Custom Drone Design hero |
| `custom-hexacopter-folded.webp` | Custom Drone Design gallery |
| `custom-hexacopter-open.webp` | Custom Drone Design gallery |
| `manufacturing-lab-concept.jpg` | Contract Manufacturing hero |
| `hero-poster.jpg` | Original social-sharing poster; retained with the source assets |

### Missing asset

- `favicon.ico` returned a 404 on the original site and could not be downloaded. No replacement
  icon was invented; the existing THANOS logo is linked as the site icon to avoid a broken request.

### Concept visuals from the original site

The original site uses four concept/illustration images that are presented like facility photographs:
`custom-design-ai.jpg`, `contract-manufacturing-option-b.png`, `design-lab-concept.jpg` and
`manufacturing-lab-concept.jpg`. They were retained because they are genuine THANOS site assets. The
service page alt text and the report identify them as conceptual visuals, not photographs of THANOS
premises.

---

## 5. Fonts

- **Barlow Condensed** — display headings on the rest of the site.
- **DM Sans** — body copy, labels, buttons and navigation.
- **Archivo** — used for the About page editorial headings, quotes and wordmarks (a geometric display face).
- **IBM Plex Mono** — used for technical indices, years and small metadata on the About page.

All are loaded from Google Fonts. The first two are the original site fonts; the last two were added
only for the About page overhaul, with no substitution of the original pairing.

---

## 6. Controlled design cleanup

The original stylesheet was heavily layered and used saturated blue radial glows behind product
images. The recreation keeps the dark navy/cyan identity but replaces the decorative treatment with
flatter, more deliberate design:

- Removed **all decorative CSS gradients** from the stylesheet.
- Product and solution image stages now use a flat matte graphite surface with a faint engineering
  grid, plus a hairline inner frame — a physical, technical presentation rather than an AI-style
  glow.
- Interior heroes and the header use flat surfaces instead of gradient washes.
- The hero video uses a flat readability scrim.
- Card corners use 2–3 px radii instead of large rounded shapes.
- Product images are fully contained inside their stages; no image can overlap card text.
- Consistent button heights, spacing and section rhythm.
- Added a visible keyboard skip link and a sticky footer for short pages.
- The SYENA model name keeps its original lowercase `i` styling.
- Form submission is honest: it validates, composes a `mailto:` enquiry, shows a status message and
  offers a draft link if the mail client does not open. There is no pretend backend.

---

## 6.1 About page overhaul (human-crafted UI/UX)

The `/about` page was rebuilt as a single editorial system. It keeps the original facts but removes
the generic dark-navy/neon-cyan treatment, AI meta-text, boxed card grids and copy repetition.

- **Palette:** the About page now uses a grounded industrial palette (`#0e1012` background,
  `#f2f2ee` primary text, `#a1a1aa` secondary text, restrained amber `#c08a4e` for key accents).
- **Typography:** Archivo is used for editorial headings and founder quotes; IBM Plex Mono is used
  for indices, years and small metadata. Headings are sentence-case with tight tracking instead of
  repeated ALL-CAPS shouts.
- **One `<h1>`:** the hero carries the single page headline; section headlines are `<h2>` and
  subsection labels are `<h3>`.
- **Hero:** editorial headline plus a small fact rail (Established 2016, Location, Scope) with
  generous negative space and a structural rule.
- **Our Story + Vision/Mission:** asymmetric 2/6/4 grid; the `2016` milestone rail, narrative and a
  stacked Vision/Mission column separated by hairlines.
- **Founders:** editorial portrait rows with real photos, crisp caption-style name/role and founder
  quotes in larger editorial type; the YouTube interview links are preserved.
- **Facility:** the real facility photo with an integrated three-metric spec bar (ISO 9001:2015,
  10,000 sq. ft., Up to 3,000 drones per year). The fourth, non-factual filler metric was removed.
- **Awards:** replaced equal-height boxes with a structured ledger table
  (Year | Award & organisation | Placing). Entries are sorted 2019 → 2019 → 2018 → 2018 → 2018 → 2017.
- **Customers:** replaced fake-button boxes with a typographic directory; each organisation name is
  plain type (no button affordance), grouped under three category labels with dot separators, so
  there are no orphan grid cells.
- **Copy fixes:** removed the Company Profile / February 2026 meta-references, the "not
  endorsements" note and the "can be upgraded" note. The legal footnote is reduced to a tiny muted
  caption: "All organization names and trademarks belong to their respective owners."
- **Casing:** `THANOS` is used consistently; award titles use normal casing (`Catapooolt`) and the
  IEEE entry no longer repeats a redundant host line.

---

## 7. Interactions recreated

- Desktop and mobile navigation, with active states, Escape-to-close and close-on-route-change.
- Internal links for all pages and products; legacy `.html` URLs redirect to clean routes.
- Hover and focus states on cards, buttons, links and form fields.
- Home hero video playback (muted, looping, inline).
- YouTube product video loaded only after clicking the play control, using
  `youtube-nocookie.com`.
- External YouTube and social links open in a new tab with `rel="noopener noreferrer"`.
- Contact form:
  - native required/email validation,
  - honeypot field,
  - product reference prefill from `/contact?product=syena-h10i`,
  - `mailto:contact@thanos.in` composition,
  - live status message and fallback draft link.
- Dynamic footer copyright year.
- Reduced-motion support and a keyboard skip link.

---

## 8. QA and tests

Testing used headless Chrome (Puppeteer) against the running Vite app.

### Visual and layout QA

- 21 routes at **1440, 1366, 768, 390 and 360 px**.
- 105 checks in total.
- **0 horizontal overflows.**
- **0 console errors.**
- **0 failed requests.**
- **0 broken or unloaded images.**
- Full-page screenshots are stored in `qa-screens/`.

### Interaction tests

| Test | Result |
| --- | --- |
| Mobile menu opens and closes | Passed |
| Menu closes after navigating | Passed |
| Empty form submission blocked and first invalid field focused | Passed |
| Valid form composes `mailto:` and shows status | Passed |
| Product reference appears from query string | Passed |
| SYENA play control swaps in the YouTube nocookie iframe | Passed |
| Keyboard skip link becomes visible on focus | Passed |

### Build

```
npm run build
✓ 53 modules transformed
dist/index.html                 1.06 kB
dist/assets/index-*.css        40.02 kB
dist/assets/index-*.js        222.63 kB
✓ built in 1.61s
```

---

## 9. Limitations

- The original `favicon.ico` is missing (404). The THANOS logo is used as the site icon instead.
- The contact form has no backend by design. It composes an email in the visitor's mail application;
  delivery depends on that application. The interface does not claim otherwise.
- YouTube embeds require network access and may be restricted by third-party cookie/privacy settings.
- The four concept/illustration images come from the original site and are not photographs of THANOS
  facilities. This is documented in the page alt text and in this report.
- Responsive QA used Chrome viewport emulation, not physical devices.
- The original site's live CSS uses layered revisions; this project uses a clean stylesheet that
  reproduces its visual values rather than importing the original CSS.

---

## 10. Project structure

```
index.html                  Fonts, meta, favicon link
src/main.jsx                React entry
src/App.jsx                 Router and legacy redirects
src/styles/site.css         Consolidated design system and responsive rules
src/data/products.js        All product content, specs, groups, related items
src/components/             Header, Footer, Layout, PageMeta, heroes, cards
src/pages/                  Home, About, Technology, Products, ProductDetail,
                            services, Contact, Privacy, NotFound
public/assets/              Local original imagery and hero video
reference_pages/            Downloaded original HTML and CSS used for the audit
scripts/                    Download, extraction, audit and QA utilities
qa-screens/                 Final 105 screenshots
qa-report.json              Machine-readable QA results
```

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

The development server is configured for **http://localhost:3000** (`strictPort: true`).

---

## 11. Deployment

- GitHub repository (public): https://github.com/charankarnasula379-code/thanos-website
- Vercel project: **thanos-technologies**
- Production URL: https://thanos-technologies.vercel.app

The repository is connected to the Vercel project, so future pushes to `main` redeploy
automatically. `vercel.json` rewrites all routes to `index.html` so React Router paths resolve
correctly on Vercel.

