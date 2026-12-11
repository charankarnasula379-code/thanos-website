# THANOS Technologies — Website

A React + Vite recreation of the THANOS Technologies website, built around the original
content, product specifications, imagery and typography.

## Stack

- React 18
- React Router 6
- Vite 5
- Plain CSS (`src/styles/site.css`)

## Local development

```bash
npm install
npm run dev
```

The development server runs at **http://localhost:3000** (`strictPort: true`).

## Production build

```bash
npm run build
npm run preview
```

The build is written to `dist/`.

## Deployment

The project is configured for Vercel. `vercel.json` rewrites all routes to `index.html` so
React Router paths such as `/products/syena-h10i` resolve correctly.

```bash
vercel --prod
```

## Structure

```
src/
  components/        Header, footer, layout, heroes, cards
  data/products.js   Product catalogue and specifications
  pages/             All site pages, including 12 product detail pages
  styles/site.css    Design system and responsive rules
public/assets/       Original downloaded imagery and hero video
```

## Content and assets

Imagery and video are stored locally in `public/assets/` and were sourced from the original
THANOS site. Product names, specifications, contact details and company information are
preserved from the source pages. The four concept images used on the service pages
(`custom-design-ai.jpg`, `contract-manufacturing-option-b.png`, `design-lab-concept.jpg`,
`manufacturing-lab-concept.jpg`) are original site assets and are presented as conceptual
visuals, not photographs of THANOS premises.

The contact form intentionally has no backend. It composes a prefilled email in the visitor's
mail application and states that plainly in the interface.

See `RECREATION-REPORT.md` for the full audit, asset mapping, QA results and limitations.
