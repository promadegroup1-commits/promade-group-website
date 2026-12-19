# PROMADE GROUP Website Guide

## Project overview

React, Vite, TypeScript, and Tailwind CSS. The application is a Vite single-page app with direct URL routes for informational pages. Vercel rewrites those routes to the app entry point. The customer quote/appointment flow and private admin workspace are existing features and are intentionally preserved.

## Pages and URLs

| Page | URL | Implementation |
| --- | --- | --- |
| Homepage | `/` | `src/main.tsx` — `HomePage` |
| Commercial Cleaning | `/commercial-cleaning` | `src/site-pages.tsx` — `CommercialPage` |
| Residential Cleaning | `/residential-cleaning` | `src/site-pages.tsx` — `ResidentialPage` |
| Our Work | `/our-work` | `src/site-pages.tsx` — `WorkPage` |
| About Us | `/about` | `src/site-pages.tsx` — `AboutPage` |
| Reviews | `/reviews` | `src/site-pages.tsx` — `ReviewsPage` |
| Service Areas | `/service-areas` | `src/site-pages.tsx` — `AreasPage` |
| Quote request | `/#request` | Existing `RequestPage` in `src/main.tsx` |
| Appointment request | `/#appointment` | Existing `RequestPage` in `src/main.tsx` |
| Internal admin | `/#admin` | Existing `AdminPage` in `src/main.tsx` |

The homepage and request/admin areas remain in the original application. Shared navigation and footer are `Header` and `Footer` in `src/main.tsx`. The informational page layouts are in `src/site-pages.tsx`, with shared responsive page styles in `src/styles.css`.

## Design system

- Navy: `#0B3A75`
- Orange: `#FF8A00`
- White: `#FFFFFF`
- Light blue: `#E6F2FF`
- Light gray: `#E5E7EB`
- Fonts: DM Sans for body text and Manrope for headings, loaded from Google Fonts in `index.html`.
- Global and page styles: `src/styles.css`.

## Images and gallery

The header and footer use the exact PROMADE GROUP logo artwork visible in the supplied brand style board, stored at `public/images/general/promade-brand-style-board.png` and positioned with a CSS crop in `src/styles.css`. The project did not contain a standalone logo file. If the company later supplies the original transparent PNG or SVG, replace the cropped board reference with that optimized standalone file.

The current new-page photography is illustrative Unsplash imagery, marked as illustrative and not PROMADE GROUP work. Image IDs, alt text, gallery titles, and categories are centralized in `src/site-content.ts` (`photoIds` and `illustrativeGallery`). To replace a photo, update its image ID there. The gallery filter and cards are rendered in `WorkPage` in `src/site-pages.tsx`.

Future company photographs can be organized in:

- `public/images/commercial/`
- `public/images/residential/`
- `public/images/gallery/`
- `public/images/about/`
- `public/images/general/`

Only use actual project photographs after the company approves them. Update `src/site-content.ts` to point to the approved local image and update its alt text. Do not present illustrative photos as completed projects or PROMADE GROUP employees.

## Services, reviews, and service areas

New service-page copy is deliberately general because detailed offerings have not been confirmed. Update the page copy in `src/site-pages.tsx` only after confirming the service scope with the company. Reviews are empty until real, approved customer feedback is supplied. Add the official Google Business Profile and review URL only after the company provides it. California is the only service region currently stated; do not add city names until confirmed.

## Quote form and contact behavior

The existing quote and appointment form lives in `RequestPage` in `src/main.tsx` and is accessed at `/#request` and `/#appointment`. Its fields, validation, estimate behavior, pending appointment behavior, database submission, and demo mode were not changed in this phase. Header quote and appointment buttons point to those same flows. The form does not send email unless a later, separately approved email configuration is completed.

Contact details are in the existing homepage/footer code: +1 (323) 573-0782, promadegroup1@gmail.com, and Instagram @promade_group.

## SEO and deployment

Page titles and descriptions are in `src/site-content.ts` and applied by `App` in `src/main.tsx`. Default description, Open Graph values, and canonical URL are in `index.html`. `vercel.json` rewrites direct page URLs to the Vite app so refreshes continue to work.

Run locally from this folder with `pnpm dev`; make a production build with `pnpm run build`. Preview builds should use the existing Vercel project and a review branch/pull request. Do not merge or deploy to production until the owner approves.