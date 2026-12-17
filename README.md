# Sarvaam Earth Foundation — Website

Phase 1 MVP for sarvaamearthfoundation.org. Built from the brief at `../Sarvaam_Earth_Foundation_Website_Brief.md`.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- lucide-react icons
- Fraunces + Inter via `next/font/google`

No CMS, no backend, no payment gateway wired. All content lives in `src/content/`.

## Run locally

```bash
cd web
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Routes

- `/` — Homepage (all 14 sections)
- `/about`
- `/what-we-do`
- `/what-we-do/[slug]` — education, healthcare, livelihoods, women-empowerment, environment, grassroots
- `/where-we-work`
- `/donate`
- `/get-involved`
- `/get-involved/corporate`
- `/get-involved/volunteer`
- `/contact`
- `/transparency`
- `/media`
- `/blog`
- `/privacy`, `/terms`, `/refund-policy`, `/grievance-redressal`, `/cookie-policy`, `/child-protection-policy`

## Pending setup

- **CSR enquiry form and newsletter signup → Google Sheet** — code is in place but the sheet is not connected yet. Steps: [`docs/google-sheet-forms-setup.md`](docs/google-sheet-forms-setup.md).

## Stubbed for later

Search the codebase for `TODO` and `NOTE` comments.

- **Interactive India map** — currently a grid of state cards (`IndiaMapPlaceholder`). Phase 2 swaps in a clickable SVG map with per-state deep-dives.
- **Payment gateway** — donation form validates + confirms, but does not call Razorpay / Cashfree. Hook point marked in `DonationWidget.tsx`.
- **Email service** — newsletter and contact forms show success states only. Would wire to Mailchimp/HubSpot in production.
- **Photography** — all images are Unsplash placeholders. Every `Image` has a `TODO: replace with actual Sarvaam photography` comment nearby.
- **Partner logos** — placeholder text logos. Replace with SVG lockups in `partners.ts` + `LogoWall.tsx`.
- **Legal copy** — policy pages carry placeholder text and an explicit note that final copy is from Sarvaam's legal team.
- **CMS** — all content is in `src/content/*.ts`. The move to a headless CMS (Sanity/Payload) is Phase 2/3 per the brief.
- **Hindi (HI) translation** — layout is sized with longer strings in mind but no i18n library is wired yet.

## Content structure

| File | Contents |
|------|----------|
| `src/content/site.ts` | Nav, footer links, social, contact details, compliance numbers |
| `src/content/focusAreas.ts` | The six programmatic focus areas |
| `src/content/stats.ts` | Homepage counter numbers |
| `src/content/stories.ts` | Stories of change |
| `src/content/leadership.ts` | Leadership team + Board of Trustees |
| `src/content/partners.ts` | Partner wall |
| `src/content/awards.ts` | Awards wall |
| `src/content/states.ts` | 12 Indian states |
| `src/content/reports.ts` | Annual reports + policies |
| `src/content/press.ts` | Press releases |
| `src/content/blog.ts` | Blog posts |

## Brand tokens

In `tailwind.config.ts` under `theme.extend.colors`:

- `brand` `#C8541F` (hover `brand-dark` `#A4431A`)
- `ivory` `#FDFAF3`
- `warm` `#F5EFE4`
- `ink` `#1A1A1A`
- `mute` `#5C5C5C`
- `accent` `#1F6B4A`
- `line` `#E8E0CF`
