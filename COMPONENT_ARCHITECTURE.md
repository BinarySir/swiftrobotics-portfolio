# SwiftRobotics — Component Architecture

## 1. Architectural principles

- Keep components focused and reusable.
- Separate content data, routing, layout and presentation.
- Prefer straightforward composition over unnecessary abstraction.
- Use one reusable project detail template driven by structured project data.
- Keep contact numbers, logo path, links and message templates in central configuration.
- Do not add a state-management library or UI library without a demonstrated need.

## 2. Approved application pages

| Route | Page | Responsibility |
|---|---|---|
| `/` | Home | Positioning, services overview, featured projects, trust/value points and enquiry CTA |
| `/projects` | Projects | Published project listing, category filters, optional search and empty state |
| `/projects/:slug` | Project Details | Reusable detail template for one project |
| `/about` | About | Team story, mission, expertise and team profiles |
| `/contact` | Contact | WhatsApp-first contact options and verified contact/social links |
| `*` | Not Found | Helpful custom 404 |

Use React Router. Ensure Vercel serves the SPA entry point for valid deep links.

## 3. Suggested folder structure

Adapt to the repository if it already has a sound structure. Do not force a destructive restructure.

```text
src/
  assets/
    images/
    logo/
  components/
    layout/
      Navbar.tsx
      MobileMenu.tsx
      Footer.tsx
      PageLayout.tsx
    common/
      Button.tsx
      Container.tsx
      SectionHeading.tsx
      PageHero.tsx
      WhatsAppButton.tsx
      EmptyState.tsx
    projects/
      ProjectCard.tsx
      ProjectGrid.tsx
      ProjectFilter.tsx
      ProjectGallery.tsx
      ProjectDetailsLayout.tsx
    services/
      ServiceCard.tsx
      ServiceGrid.tsx
    team/
      TeamMemberCard.tsx
      TeamGrid.tsx
  data/
    projects.ts
    services.ts
    team.ts
    categories.ts
    siteConfig.ts
  pages/
    HomePage.tsx
    ProjectsPage.tsx
    ProjectDetailsPage.tsx
    AboutPage.tsx
    ContactPage.tsx
    NotFoundPage.tsx
  types/
    index.ts
  utils/
    whatsapp.ts
  App.tsx
  main.tsx
```

## 4. Component responsibilities

### Layout
- `Navbar`: desktop navigation, brand/logo, enquiry CTA and current-route indication.
- `MobileMenu`: accessible small-screen navigation with open/close behavior.
- `Footer`: site navigation, verified contact options and relevant brand details.
- `PageLayout`: shared page shell and consistent content container.

### Common
- `Button`: consistent button/link styling and interaction states.
- `Container`: shared responsive width and horizontal padding.
- `SectionHeading`: reusable section title and optional supporting text.
- `PageHero`: reusable page-introduction pattern where appropriate.
- `WhatsAppButton`: creates a WhatsApp link using central configuration and an appropriate message.
- `EmptyState`: helpful no-results/no-projects state.

### Projects
- `ProjectCard`: concise project preview.
- `ProjectGrid`: responsive collection of cards.
- `ProjectFilter`: category filtering with accessible controls.
- `ProjectGallery`: responsive mixed-media gallery honoring per-image presentation metadata. Renders any number of images with an adaptive layout (single, paired, balanced grid, or featured-plus-grid) and an accessible lightbox with previous/next, counter, captions and keyboard controls.
- `ProjectDetailsLayout`: reusable detail sections; omit optional sections when content is missing. Shows the primary category prominently and lists meaningful secondary categories only when present.

### Services and team
- `ServiceCard` / `ServiceGrid`: present approved service data.
- `TeamMemberCard` / `TeamGrid`: render published team profiles on About page only.

## 5. Data flow

- Page components read centralized typed data.
- Reusable components receive typed props.
- Project list and detail pages use the same `projects` data source.
- A project detail route resolves by stable `slug`; invalid slugs render Not Found.
- Only `published: true` projects are public.
- Featured projects are filtered from published projects.
- Filters should update visible project data without duplicating the source dataset.
- Optional fields are conditionally rendered, not filled with invented copy.

## 6. WhatsApp behavior

Keep numbers and message templates in `data/siteConfig.ts`. A small utility may:
1. Normalize a configured number by removing `+`, spaces, parentheses and hyphens for WhatsApp.
2. URL-encode the prefilled message.
3. Build a `https://wa.me/<digits>?text=<encoded-message>` URL.
4. Build a `tel:+<digits>` URL for direct calls (preserve the leading `+`).

Configured contacts (all support WhatsApp and telephone), in order:
- `+2348152921626` (primary / default CTA)
- `+2347019789973`
- `+2349152729015`

The primary number is the default CTA destination; the others are alternates. Do not hardcode any number in individual page components.

## 7. Contact form policy

WhatsApp-first contact is the approved MVP approach. Do not create a fake form that appears to submit but does nothing. Only add a form if a real submission destination/service is selected, configured and tested.

## 8. Routing, SEO and resilience

- Use stable project slugs.
- Add page-specific document titles and descriptions.
- Use semantic landmarks and one clear page-level heading.
- Add a custom 404.
- Add a Vercel SPA rewrite/fallback.
- Ensure missing image assets and missing optional data do not crash pages.
- Avoid broken external links; omit links that have not been verified.

## 9. Architecture boundaries

Out of scope unless explicitly approved:
- Backend/database
- Authentication and roles
- Admin dashboard or CMS
- Payments
- Client/student portals
- Tracking/analytics systems
- Blog
- Individual team-member pages

If content management becomes necessary later, propose a separate future phase rather than introducing it into the MVP.

## 10. Presentation quality and page-specific composition

Reusable components should create consistency without making every section look identical. Do not force every page into the same repeated card-grid pattern.

- Compose each page around its purpose and content.
- Reuse foundational elements (container, buttons, typography, spacing, navigation), but allow page sections to have different layouts when justified.
- Avoid components whose only purpose is decorative filler.
- Do not build fake UI previews or dashboard mockups to make the site appear more technical.
- Project cards must use actual project data and approved media; development placeholders must remain clearly marked and unpublished.
- Keep component APIs small and meaningful. Do not add abstraction solely to make the code appear sophisticated.
- Review the rendered interface, not just component code, at desktop, tablet and mobile sizes.
