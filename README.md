# THANOS Technologies — Company Website Redesign

Premium aerospace & unmanned systems marketing website for **THANOS Technologies Private Limited** (*Designed & Built in India · Since 2016*).

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** CSS Modules + custom design tokens (`#FFFFFF`, `#FC5500`, `#000000`), Space Grotesk & Inter via `next/font/google`
- **Data:** Centralised in `src/data/products.ts` and `src/data/company.ts`

## Getting Started

```bash
npm install
npm run dev
```

Build and verify:

```bash
npm run typecheck
npm run lint
npm run build
```

## Enquiry Form Backend Integration

`src/app/api/enquiry/route.ts` validates enquiries on the server and **never reports fake success**.
Copy `.env.example` to `.env.local` and configure one of:

1. **Resend HTTPS API:** `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` (optional `ENQUIRY_CC_EMAIL`)
2. **Webhook (Zapier / Make / n8n / CRM):** `ENQUIRY_WEBHOOK_URL` (optional `ENQUIRY_WEBHOOK_SECRET`)

If neither is configured, the API returns HTTP `503` (`NOT_CONFIGURED`) and the form directs visitors to `sales@thanos.in`, `contact@thanos.in`, or `+91 9154370050`.

## Image Pipeline

- Original catalogue PDF and raw alpha-channel extractions: `assets-source/catalogue/`
- Official site reference assets: `assets-source/official-site/`
- Lossless edited PNG masters: `assets-edited/products/`
- Optimised website WebP assets: `public/images/products/`, `public/images/hero/`, `public/images/company/`, `public/images/brand/`
- Reproducible scripts: `tools/extract_catalogue.py`, `tools/process_products.py`, `tools/make_hero.py`, `tools/finalize_brand_assets.py`