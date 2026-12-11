# Greentev Energy

A Next.js App Router site for Greentev Energy: clean energy for essential
services and productive enterprises.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Three.js for the real-time hero scene
- Static content with server-rendered pages

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Structure

- `src/app/page.tsx` — home
- `src/app/about/page.tsx` — who we are, programme, implementation, warranty
- `src/app/sectors/page.tsx` — healthcare, agriculture, education, markets, small businesses
- `src/app/systems/page.tsx` — system configurations, comparison, warranty
- `src/app/projects/page.tsx` — EM-ONE and programme reach
- `src/app/contact/page.tsx` — contact details and enquiry form
- `src/components/hero-scene.tsx` — Three.js scene (client only, WebGL)
- `src/lib/content.ts` — site data, sectors, systems and partnership lists

## Content

The site copy is based on the shared ChatGPT brief for Greentev Energy and the
product brochure. Contact details are Anuoluwapo Abdullahi,
abdullahianuoluwapo@yahoo.com, +234 903 474 5418, at 5, Kwaji Close, Maitama,
FCT, Abuja, Nigeria.

The contact form opens the visitor's email client with the enquiry details; it
does not send through a backend yet. Replace the `mailto:` logic with a form
service or API endpoint when you are ready.

The photos in `public/images` are extracted from the product brochure. Replace
them with dated project photography when available.

## Deployment

Set the production domain in `src/app/sitemap.ts` and `src/app/robots.ts` if it
is different from `https://greentevenergy.com`.

## Notes

- The hero uses WebGL. It is hidden below the mobile breakpoint and renders a
  static fallback there. It respects `prefers-reduced-motion`.
- Prices are shown as quoted in the brochure. Final pricing is confirmed after
  a site assessment.