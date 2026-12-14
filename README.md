# SwiftRobotics Website

Public-facing portfolio and service website for SwiftRobotics, a multidisciplinary technology and engineering team.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

## Prerequisites

- Node.js 20+ (recommended)
- npm

## Local development

```bash
npm install
npm run dev
```

The Vite dev server URL is printed in the terminal (typically `http://localhost:5173`).

## Checks and production build

```bash
npm run typecheck   # TypeScript project references (tsc -b)
npm run lint        # ESLint
npm run build       # tsc -b && vite build
npm run preview     # preview the production build locally
```

The production output is generated in `dist/`.

## Project structure

```text
public/
  favicon.webp
src/
  assets/
    logo/                    # Brand logo asset
    dev-placeholders/        # Dev-only placeholder SVGs (not used in production)
  components/
    common/                  # Shared UI (Button, Container, PageHero, etc.)
    layout/                  # Navbar, Footer, PageLayout
    projects/                # Project cards/filter/gallery/details
    services/                # Service cards/grid
    team/                    # Team cards/grid
  data/
    siteConfig.ts            # Central site config (name, tagline, contacts, WhatsApp messages)
    projects.ts              # Project records + published/dev filtering helpers
    services.ts              # Service records
    team.ts                  # Team records + filtering helpers
  hooks/
  pages/                     # Route pages
  types/                     # Shared TypeScript types
  utils/                     # Helpers (WhatsApp URL builder)
vercel.json                  # SPA rewrite for React Router deep links
```

## Content and configuration

### Contact details

Edit `src/data/siteConfig.ts`:

- `contacts.numbers` — each entry has `id` and `phone` (keep full international format, e.g. `+234...`). Numbers are shown on the Contact page as WhatsApp cards and in the Footer with both WhatsApp and telephone links.
- `whatsappMessages.general` / `whatsappMessages.projectEnquiry`
- `name`, `tagline`, `logoPath` only when intentionally changing brand config

Do not scatter phone numbers through components; use `siteConfig` and `src/utils/whatsapp.ts` (`buildWhatsAppUrl` and `buildTelUrl`).

### Projects

Edit `src/data/projects.ts`.

- Add real projects as `Project` objects (see `src/types/index.ts`).
- Only records with `published: true` are shown publicly by the getter functions.
- `featured: true` projects may appear in the Home featured section (must also be published).
- Use real, approved content only. Do not invent titles, results, metrics, client names, testimonials, or media.
- For images, prefer storing real project media under `src/assets/images/projects/<slug>/` and import them, or under `public/images/projects/<slug>/` for static paths.
- Each gallery image should include accurate `alt`, and set `displayMode`/`aspectRatio`/`position` as needed.
- `category` is the project's single primary category (used on cards and category filters). Add optional `secondaryCategories` only when another discipline is meaningfully involved; valid IDs live in `src/data/categories.ts`.
- A project's `gallery` array may contain any number of images. The project details page shows every valid image and adapts its layout to the count; the Projects listing still uses only the first image as the cover.

Development placeholders:

- Sample placeholder projects/team profiles are gated by `import.meta.env.DEV` and are excluded from production builds.
- Placeholder SVGs live in `src/assets/dev-placeholders/` and are only referenced by dev-gated sample data.
- When real projects are added, remove the dev sample records (or keep them inside the DEV-only block) and delete unused dev placeholder assets.

### Team members

Edit `src/data/team.ts`.

- Add approved team members with real names/roles/bios/specialties.
- Only `published: true` members are shown.
- Team profiles appear on the About page only (no separate team route).

### Services

Edit `src/data/services.ts` and keep entries aligned with actual SwiftRobotics services.

## Routing / deployment notes

- Routes: `/`, `/projects`, `/projects/:slug`, `/about`, `/contact`, and `*` (404).
- `vercel.json` includes a rewrite so React Router deep links work on refresh/direct navigation.
- Vite config is default (`vite.config.ts`) and produces static assets in `dist/`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, import the GitHub repository.
3. Confirm settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Deploy.
5. After deploy, verify:
   - Home/projects/about/contact load
   - Direct refresh on `/projects` and a project detail URL works (SPA rewrite)
   - WhatsApp buttons open correct numbers/messages
   - No placeholder project/team content appears

## Domain (when acquired)

- Add the domain in Vercel Project Settings > Domains.
- Configure DNS as instructed by Vercel.
- After the real domain is live, optionally add canonical/OG URL metadata using the real domain only.
- Do not invent or hardcode a fictional production domain before it exists.
