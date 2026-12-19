# Changelog

## 2026-12-19 — Use the supplied PROMADE GROUP logo

- Replaced the hand-drawn header/footer mark with the logo artwork shown on the supplied brand style board, using the original artwork as a cropped image sprite for light and dark backgrounds.
- Added the supplied board image under `public/images/general/` so the logo remains faithful to the provided reference.

## 2026-12-19 — Internal page visual refinement

- Rebuilt the dedicated pages with distinct, responsive layouts for commercial cleaning, residential cleaning, the illustrative gallery, company approach, reviews, and California service areas.
- Added consistent page typography, photography treatments, section spacing, and mobile layouts that use the existing navy and orange brand palette.
- Kept the homepage structure, quote and appointment forms, admin area, business claims, and estimate behavior unchanged.
- Built successfully with `pnpm run build`; this preview is for review and does not update production.

## 2026-12-19 — First informational-page expansion

- Added independent routes for Commercial Cleaning, Residential Cleaning, Our Work, About Us, Reviews, and Service Areas.
- Added shared navigation links, responsive layouts, page metadata, illustrative gallery filters, and Vercel SPA rewrites.
- Added `WEBSITE_GUIDE.md` and centralized new-page photo IDs, gallery entries, and page metadata in `src/site-content.ts`.
- Preserved the existing homepage, quote and appointment form structure and behavior, admin workspace, estimate behavior, and current demo/backend behavior.
- No email provider was configured. No real customer details, reviews, service-area cities, certifications, or completed project claims were added.