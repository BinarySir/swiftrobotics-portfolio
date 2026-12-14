# SwiftRobotics Ã¢â‚¬â€ Project Status

> Update this document after every meaningful implementation phase. Record what is actually complete; do not mark work complete based only on intention.

## 1. Project overview

- **Project:** SwiftRobotics website
- **Purpose:** Public-facing portfolio and service website for a multidisciplinary technology and engineering team.
- **Positioning:** Turning Ideas Into Practical Technology Solutions.
- **MVP pages:** Home, Projects, Project Details, About, Contact, Not Found.
- **Approved stack:** React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, GitHub and Vercel.
- **Backend/database:** Not included in MVP.

## 2. Confirmed setup information

| Item | Current value/status |
|---|---|
| Primary WhatsApp/phone | `+2348152921626` |
| Secondary WhatsApp/phone | `+2347019789973` |
| Third WhatsApp/phone | `+2349152729015` |
| Domain | Not acquired yet |
| Logo | Original `swiftrobotics-logo.webp` supplied; 640 Ãƒâ€” 640 RGB WebP with black background |
| Initial project target | 6Ã¢â‚¬â€œ10 real projects |
| Visual direction | Hybrid dark/light |
| Visual personality | Premium and minimal |
| Content density | Balanced |
| Fonts | Manrope headings, Inter body |
| Accent | Provisional cyan `#00D9EE` |

## 3. Product decisions

- Multidisciplinary technology team positioning; student project support is a major audience, not the only audience.
- Research and technical documentation is both a service and a project category.
- Team profiles appear on About page only.
- One reusable dynamic project details template.
- Structured project image objects with per-image fit/aspect/position metadata.
- Mixed project gallery layouts that preserve each image's natural proportions.
- WhatsApp-first contact; no fake form.
- No domain has been purchased. Do not invent a production domain.
- Use the supplied original `swiftrobotics-logo.webp`; preserve its black background and proportions.

## 4. Implementation phases

| Phase | Scope | Status |
|---|---|---|
| 0 | Inspect repository, dependencies and existing implementation; report plan | Complete (inspection/docs baseline) |
| 1 | Foundation: config, routing, tokens, global styles, fonts and responsive container | Complete (verified) |
| 2 | Shared layout and common components | Complete (verified) |
| 3 | Home, Projects, Project Details, About, Contact and 404 pages | Complete (implemented + typecheck/lint/build verified; manual browser QA pending) |
| 4 | Connect approved content data and project filtering/details | Complete for dev-preview data wiring (real approved content still pending) |
| 5 | QA: responsive behavior, navigation, filters, WhatsApp, images, accessibility and build | Partially complete (automated checks pass; manual browser/device QA pending) |
| 6 | Deployment preparation: Vercel fallback, SEO, favicon, README and final verification | Partially complete (ercel.json + favicon/meta present; README/domain/final QA pending) |

Update each status to In progress, Blocked or Complete only when accurate.

## 5. Content and asset checklist

### Required before public launch
- [x] Original logo asset supplied (`swiftrobotics-logo.webp`); place it at `src/assets/logo/swiftrobotics-logo.webp`
- [ ] Confirmed project titles and descriptions for 6Ã¢â‚¬â€œ10 launch projects
- [ ] Project categories and project types/attribution
- [ ] Project screenshots/photos/diagrams and permission to publish
- [ ] Approved technology lists and feature descriptions for each project
- [ ] Verified public demo/repository/documentation URLs, where available
- [ ] Team member names, roles, bios and approved photos/links
- [ ] Verified email and social links, if they should be displayed
- [ ] Domain purchase and DNS configuration (when ready)

### Already confirmed
- [x] Primary WhatsApp number supplied
- [x] Secondary WhatsApp number supplied
- [x] Domain status: not yet acquired
- [x] Original logo supplied; black-background WebP, use proportionally on dark surfaces
- [x] Initial portfolio target: 6Ã¢â‚¬â€œ10 projects

## 6. Known constraints and risks

- The original logo is now available as a 640 Ãƒâ€” 640 RGB WebP with a black background. It is not transparent; use it proportionally and check its appearance against dark/light sections.
- No domain is available yet; production canonical URL and domain-specific metadata cannot be finalized.
- Real project content and media have not yet been supplied in this setup record.
- Do not invent project content to make the site look populated.
- Do not publish private, unauthorized or misleading project material.
- WhatsApp numbers must be centralized and tested on desktop and mobile.
- Vercel deep-link fallback must be verified before deployment.
- The repo currently has no app scaffold (no `package.json`/Vite/Tailwind/React files). Foundation must be initialized before page work.
- Master prompt's sample structure shows `public/logo.png`; project docs use `src/assets/logo/swiftrobotics-logo.webp` (matches supplied asset). Keep docs' path as the source of truth.

## 7. Current blockers

**Implementation blockers (must resolve before build):** none technical beyond initialization; stack/dependencies must be installed and configured (Phase 1).

**Content/launch blockers:**
1. Real project content for 6Ã¢â‚¬â€œ10 projects (titles, descriptions, categories/types, contribution, tech, features, approved media, links/permissions).
2. Approved team profile information (names, roles, specializations, bios/photos/links as available).
3. Verified email/social links, if they should be shown.
4. Domain purchase/DNS when custom-domain deployment is desired.
5. Visual check of supplied logo on dark/light surfaces during implementation.

## 8. Repository inspection findings (2026-12-10)

- **Existing files:** `AGENTS.md`, `DESIGN_SYSTEM.md`, `COMPONENT_ARCHITECTURE.md`, `DATA_MODEL.md`, `PROJECT_STATUS.md`, `SWIFTROBOTICS_MASTER_PROMPT.md`, `src/assets/logo/swiftrobotics-logo.webp` (7858 bytes). No other source files.
- **Structure:** No `package.json`, no `node_modules`, no `vite.config.*`, no `tsconfig*`, no `index.html`, no `public/`, no `src` app code, no git repo.
- **Dependencies/scripts:** none installed/configured.
- **Implementation state:** no website implementation started; only documentation and the supplied logo asset exist.
- **Risks/issues:** initializing Vite in a non-empty directory requires care (preserve docs and logo); no real content/assets for projects/team; logo has black background (dark-surface treatment needed).
- **Doc consistency check:** the 5 project docs align with the master prompt on stack, scope, WhatsApp numbers, logo handling, no-domain rule, data-driven architecture, and no-fake-content rules. Minor path difference (`public/logo.png` in prompt sample vs `src/assets/logo/swiftrobotics-logo.webp` in docs) is intentional/resolved by docs.

## 9. Phase 1 implementation record (2026-12-10)

**Completed (verified):**
- Safe scaffold in non-empty repo: preserved all docs and `src/assets/logo/swiftrobotics-logo.webp`.
- Config created: `package.json`, `tsconfig.json/app/node`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `.gitignore`, `vercel.json` (SPA rewrite), `index.html` (fonts/meta/favicon).
- Dependencies installed (`node_modules` present). `package-lock.json` was missing after an interrupted install; generated via `npm install --package-lock-only --ignore-scripts --no-audit --no-fund` (no module reinstall).
- Foundation code: `src/main.tsx` (BrowserRouter), `src/index.css` (Tailwind + tokens/base/focus/reduced-motion), `src/types/index.ts`, `src/data/siteConfig.ts` (centralized WhatsApp numbers/messages/logo/tagline/category labels/services shell), `src/utils/whatsapp.ts`, `src/components/common/Container.tsx`, minimal layout shell (`Navbar`/`Footer`/`PageLayout`) and 6 route placeholder pages for routing validation.
- Asset handling: logo referenced centrally via imported asset; favicon copied to `public/favicon.webp`.
- Fix applied: initial files were written with UTF-8 BOM causing PostCSS/Vite parse error; all created source/config files were rewritten as UTF-8 without BOM.

**Verification (passed):**
- `node node_modules/typescript/bin/tsc --noEmit` Ã¢â‚¬â€ pass (no errors).
- `node node_modules/eslint/bin/eslint.js .` Ã¢â‚¬â€ pass (no errors).
- `node node_modules/vite/bin/vite.js build` Ã¢â‚¬â€ pass (`dist/` generated).

**Not done / outstanding (next phases):**
- Phase 2 full shared component build-out (project/service/team components, refined nav/menu states, buttons/section headings/WhatsApp component, etc.).
- Phase 3 full page implementations with deliberate non-template design.
- Real project/team/contact content and media (content blockers remain).
- Phase 5 full QA (responsive/manual browser checks, accessibility pass, WhatsApp device checks) and Phase 6 README/metadata polish.

## 10. Phase 2 implementation record (2026-12-10)

**Completed:**
- Layout: `Navbar` (sticky dark header, logo with preserved proportions on dark surface, desktop nav + primary WhatsApp CTA, mobile menu toggle with `aria-expanded`/`aria-controls`, closes on navigation), `Footer` (brand/contact/nav blocks, primary+secondary WhatsApp links from config), `PageLayout` (skip link, main landmark).
- Common: `Container`, `Button` (link/button/anchor variants, focus/hover/active states), `SectionHeading` (light/dark tone), `PageHero`, `WhatsAppButton` (central number/message + URL builder), `EmptyState`.
- Projects: `ProjectCard`, `ProjectGrid`, `ProjectFilter` (accessible pressed-state buttons), `ProjectGallery` (per-image fit/aspect/position, lazy images), `ProjectDetailsLayout` (conditional optional sections/links, contribution, contextual WhatsApp CTA).
- Services: `ServiceCard`, `ServiceGrid` (data-driven, icon map).
- Team: `TeamMemberCard`, `TeamGrid` (published/empty-state handling; no fabricated profiles).
- Fixes during verification: removed UTF-8 BOM issue earlier (Phase 1 files); fixed `Button` unused-var lint errors; normalized invalid Tailwind font-weight class names to `font-bold`/`font-semibold`/`font-extrabold`; fixed footer text encoding artifact.

**Verification (passed):**
- `node node_modules/typescript/bin/tsc --noEmit` Ã¢â‚¬â€ pass.
- `node node_modules/eslint/bin/eslint.js .` Ã¢â‚¬â€ pass.
- `node node_modules/vite/bin/vite.js build` Ã¢â‚¬â€ pass.

**Structure/duplication check:** no duplicate component responsibilities found; grid wrappers are small/typed per domain (acceptable). Shared primitives (`Container`, `Button`/WhatsAppButton, `SectionHeading`, `EmptyState`) centralize repeated patterns.

**Outstanding / risks:**
- Pages are still placeholders (Phase 3) so new shared components are mostly not yet wired into final page compositions.
- Manual browser QA (mobile menu feel, focus order on real devices, WhatsApp deep-link behavior, responsive spacing) still needed in Phase 5.
- Real project/team/media/content still missing (content blockers).

## 11. Next action

Proceed to Phase 3 only after user confirmation: implement full page compositions (Home/Projects/Project Details/About/Contact/NotFound) using these components, with distinctive non-template layout and no fabricated content.

## 9. Additional quality requirement Ã¢â‚¬â€ authentic, non-template design

The user has explicitly emphasized that the website must not look AI-generated. This is now a non-negotiable acceptance criterion.

The intended result is a deliberately designed, distinctive and credible SwiftRobotics websiteÃ¢â‚¬â€not a generic AI landing-page template. Avoid repetitive card grids, generic slogans, excessive gradients/glows, glassmorphism, random decorative graphics, fake dashboards, stock imagery unrelated to the team's work, fabricated proof points and unnecessary animation.

Use authentic project media and specific, truthful copy. Give each page a composition suited to its purpose. Review the running site at desktop, tablet and mobile sizes and correct visual weaknesses before marking the UI complete.

This requirement must be followed alongside `AGENTS.md` and `DESIGN_SYSTEM.md`.
## 11. Phase 3 implementation record (2026-12-10)

**Pages implemented (all 5 + 404):**
- `HomePage`: dark hero (positioning, primary/secondary CTAs), services overview (data-driven), featured projects grid, "why work with us" value points, student-support section (legitimate guidance wording), closing WhatsApp CTA. Dev-only amber notice when placeholder projects are shown.
- `ProjectsPage`: page hero, category filter + search (keyword across title/description/overview/tech/features), result count, clear-filters action, responsive grid, empty/no-results states. Dev-only placeholder notice.
- `ProjectDetailsPage`: dynamic route by slug using shared `ProjectDetailsLayout`; 404-style not-found state for missing/unpublished slugs; related projects; back link; dev-only notice.
- `AboutPage`: story/mission/positioning, principles, capabilities (from services data), team grid on About only, WhatsApp CTA. Dev-only placeholder notice.
- `ContactPage`: WhatsApp-first with primary + secondary numbers and prefilled messages, "what to include" guidance, project-enquiry CTA. No fake form. No invented email/socials.
- `NotFoundPage`: custom 404 (already present, kept).

**Components reused:** `PageLayout/Navbar/Footer/Container/Button/SectionHeading/PageHero/WhatsAppButton/EmptyState/ProjectGrid/ProjectCard/ProjectFilter/ProjectDetailsLayout/ProjectGallery/ServiceCard/TeamGrid/TeamMemberCard`.

**Placeholder content (dev preview only):** 8 sample projects in `src/data/projects.ts` covering all 5 categories (`software-development` x2, `ai-machine-learning` x2, `hardware-embedded-systems` x2, `research-documentation` x1, `other-engineering` x1) with varied types (team/collaborative/assisted), lengths, tech/features/objectives, and mixed galleries. 4 placeholder team profiles in `src/data/team.ts`. Neutral SVG placeholders in `public/images/placeholders/` (desktop UI, mobile portrait, hardware photo-style, AI detection output, system diagram, IoT device/dashboard, generic) to test contain/cover/portrait/landscape/mixed ratios.

**Dev-only placeholder mechanism (explicit/maintainable):**
- `Project`/`TeamMember` include `isDevelopmentPlaceholder?: boolean`.
- `src/data/projects.ts` exports `isDevelopment = import.meta.env.DEV` and sets `projects` to `[]` unless `import.meta.env.DEV` is true; the sample records exist only inside the DEV branch. `getVisibleProjects/getFeaturedProjects/getProjectBySlug/getRelatedProjects` filter by `published` and exclude placeholders when not DEV.
- `src/data/team.ts` uses the same DEV-guard pattern for `teamMembers` and `getVisibleTeamMembers()`.
- Pages use the getter functions (never raw arrays) so listing, featured, and dynamic detail routes cannot expose placeholder records in production.
- Dev-only amber notices render only when `import.meta.env.DEV` and placeholder records are present.

**Production exclusion verification:** production `vite build` passes; `dist/assets/*.js` contains 0 matches for sample placeholder titles/names ("Operations Management Platform (Sample)", "Team Member Name (Placeholder)"). Note: neutral placeholder SVG files under `public/images/placeholders/` are static assets copied by Vite, but they are unreferenced in production because no placeholder records are loaded; replace/remove them when real media is added.

**How to replace placeholders later:**
1. Add real approved projects to `src/data/projects.ts` as normal `Project` records (`published: true`, `isDevelopmentPlaceholder` omitted/false) with real images under `src/assets/images/projects/` or `public/images/projects/`.
2. Add real approved team members to `src/data/team.ts` (`published: true`, no placeholder flag).
3. Remove or ignore the DEV-only sample arrays once real content exists (or keep them for local layout testing).
4. Update WhatsApp/email/socials in `src/data/siteConfig.ts` only with verified details.
5. No page/component redesign needed.

**Checks (passed):** `node node_modules/typescript/bin/tsc --noEmit` PASS; `node node_modules/eslint/bin/eslint.js .` PASS; `node node_modules/vite/bin/vite.js build` PASS.

**Outstanding / issues:**
- Real project/team content, real photos/screenshots, verified email/socials, and domain are still required before public launch.
- Manual browser visual QA (desktop/tablet/mobile), keyboard/focus pass, and real WhatsApp deep-link device test still needed (Phase 5). I could not capture screenshots in this CLI environment; run `npm run dev` locally for visual inspection.
- Placeholder SVGs in `public/images/placeholders/` are generic and unreferenced in prod, but can be deleted when real assets replace them.
- `npm` CLI was not on PATH in this shell; checks used `node node_modules/...` binaries directly.

## Visual refinement pass (2026-06-10)
- Refined tokens in 	ailwind.config.js / src/index.css: softened main accent #35B9C7, bright CTA accent #00D9EE, dark surface variants, panel shadows, grid/radial utilities, restrained reveal/float animations with prefers-reduced-motion fallback.
- Added HeroVisual, Reveal, useReveal; refined Navbar/Footer/Button/WhatsApp/SectionHeading/PageHero/Project cards-filter-gallery/details/Service cards/Team cards.
- Refined pages: Home, Projects, About, Contact, Project Details related/empty states, Not Found.
- Production safety rechecked: dev-only placeholder projects/team remain gated by import.meta.env.DEV; production build contains no sample project/team placeholder strings.
- Checks: 
ode node_modules/typescript/bin/tsc --noEmit PASS; 
ode node_modules/eslint/bin/eslint.js . PASS; 
ode node_modules/vite/bin/vite.js build PASS.
- Dev server running for manual visual review: http://localhost:5173/ (PID 13304). Stop with Stop-Process -Id 13304.


## 12. Phase 5 QA record (2026-06-10)

### Automated checks (executed, passed)
- 
ode node_modules/typescript/bin/tsc --noEmit — PASS.
- 
ode node_modules/eslint/bin/eslint.js . — PASS (after fixing one unused import in src/pages/NotFoundPage.tsx).
- 
ode node_modules/vite/bin/vite.js build — PASS (production build).

### Production/dev-placeholder exclusion (executed, passed)
- dist/assets/*.js searched for Operations Management Platform (Sample), Team Member Name (Placeholder), Development preview: — 0 matches.
- Confirmed data gates remain in src/data/projects.ts and src/data/team.ts (import.meta.env.DEV only); public getters filter unpublished/placeholder records.

### Route/content/link checks (code + smoke, passed)
- Routes present in src/App.tsx: /, /projects, /projects/:slug, /about, /contact, * (NotFound).
- Internal links point to existing routes (/, /projects, /about, /contact, project slugs from published data).
- Invalid slug renders project-not-found state (ProjectDetailsPage).
- ercel.json SPA rewrite present for deep links (/(.*) -> /index.html).
- No href="#", empty hrefs, console.log, or debugger found in src.

### WhatsApp checks (executed, passed)
- Centralized numbers in src/data/siteConfig.ts: +2348152921626, +2347019789973, +2349152729015 (confirmed order).
- URL builder verified by Node execution (src/utils/whatsapp.ts logic): produces https://wa.me/2348152921626?... and https://wa.me/2347019789973?... with encoded prefilled general/project messages.
- Contact page exposes both numbers; project detail CTA includes project title in prefilled message.

### Accessibility/motion checks (code review, passed)
- Skip link in PageLayout; semantic landmarks (header/nav/main/footer), labeled mobile menu button (ria-expanded/controls/label), ria-label on logo/home links.
- Visible focus styles in src/index.css; buttons/links have focus-visible rings.
- Images use lt, loading="lazy", aspect-ratio containers, and object-contain/object-cover handling.
- Reduced motion supported globally (prefers-reduced-motion disables animation/transition durations) and reveal logic also checks reduced motion.

### Headless render smoke checks (executed, limited)
- Dev server was running at http://localhost:5173/ during QA.
- Headless Edge screenshots captured successfully for: home desktop (1366x900), home tablet (768x1024), home mobile (390x844), projects desktop, about desktop, project detail desktop, contact desktop, not-found desktop.
- This confirms routes rendered in a real Chromium engine at multiple viewports; it is **not** a substitute for full manual interactive browser/device QA.

### Issues found/fixed during QA
- Fixed production-unsafe/garbled NotFound page state by restoring the intended 404 UI (src/pages/NotFoundPage.tsx) and removing unused import.
- Fixed stale hover:bg-brand-darkAlt on ProjectDetailsPage invalid-slug CTA to match refined token usage.
- Fixed Contact page "Open chat" text to use dark readable text with cyan arrow accent.
- Added .reveal reduced-motion override so reveal content is fully visible when motion is reduced.

### Not fully verified (manual needed)
- Real interactive keyboard traversal/tab order in a browser (desktop/mobile).
- Real mobile menu touch interaction/visual feel on physical devices.
- Actual WhatsApp deep-link handoff on mobile/desktop WhatsApp clients.
- Human visual judgment for spacing/contrast/crops across all breakpoints and long-content cases.
- Screen-reader behavior beyond semantic/ARIA code inspection.

### Blockers / recommendations before deployment prep
- **Blockers (content/launch):** real approved project content/media (6–10), real team profiles/photos, verified email/socials (if shown), domain/DNS when ready.
- **Recommendations:** run a quick manual browser pass (Chrome/Edge + mobile viewport/device) for nav/menu, filters/search, project detail slugs, WhatsApp links, and keyboard focus; then proceed to Phase 6 (README/deploy notes/Vercel preview).

## 13. Phase 6 deployment-preparation record (2026-06-10)

### Changes made (production-readiness only)
- Added README.md with project overview, stack, prerequisites, scripts, structure, content/config replacement instructions, and Vercel deployment/domain notes.
- Updated index.html with SEO/social metadata (description, 	heme-color, Open Graph/Twitter title+description+type/card). No domain/canonical/social URL invented.
- Moved dev-only placeholder SVGs from public/images/placeholders/ to src/assets/dev-placeholders/ and updated dev-gated image references in src/data/projects.ts so placeholder media is not copied to production dist.
- Verified existing production config: ite.config.ts (default Vite React build), ercel.json SPA rewrite (/(.*) -> /index.html), package.json scripts (dev/build/preview/lint/typecheck), .gitignore excludes dist/
ode_modules.

### Final verification (executed, passed)
- 
ode node_modules/typescript/bin/tsc --noEmit — PASS.
- 
ode node_modules/eslint/bin/eslint.js . — PASS.
- 
ode node_modules/vite/bin/vite.js build — PASS.

### Production output inspection (executed)
- dist/ contains only: index.html, avicon.webp, ssets/index-*.css, ssets/index-*.js, ssets/swiftrobotics-logo-*.webp (no placeholder SVGs/media, no dev-preview assets).
- dist/assets/*.js searched for sample placeholder project/team strings, Development preview:, /images/placeholders/, dev-placeholders — 0 matches.
- No fake testimonials/awards/client claims/stats found in source scan.

### Safety/route notes
- Dev placeholder projects/team remain DEV-gated (import.meta.env.DEV) and filtered by published getters.
- Routes configured: /, /projects, /projects/:slug, /about, /contact, *.
- Vercel SPA rewrite is configured for deep-link refresh; actual Vercel refresh behavior must be verified after deploy.

### External requirements / blockers
- Real approved project content/media (6–10), real team profiles/photos.
- Verified email/social links if they should be shown.
- Domain purchase/DNS (optional later).
- Actual Vercel deployment and post-deploy smoke test (not performed).

## 14. Next action
- User to run manual final check if desired, then deploy via Vercel using README steps. After first deploy, verify deep links, WhatsApp links, and absence of placeholder content on production URL.

## 15. Project details gallery enhancement (2026-12-12)

### What changed
- `src/components/projects/ProjectGallery.tsx`: rebuilt as an adaptive multi-image gallery. It renders every valid image in `project.gallery` and switches layout by count: single image (centered, portrait-aware), paired two-column, balanced three-column, or featured image plus two-column grid for 4+ landscape-led galleries. Portrait-led galleries use a uniform grid so screenshots are not blown up full width.
- Added an accessible lightbox opened from any image: previous/next navigation, image counter, captions, Escape to close, Left/Right arrow keys, focus trapping, focus restoration, body scroll lock, and graceful "image unavailable" fallbacks.
- Preserved per-image `alt`, `caption`, `displayMode`, `aspectRatio` and `position`; no data model changes were required.
- `src/data/projects.ts`: expanded dev-only sample galleries to cover 1, 2, 3 and 5 images. Added 6 new visually distinct SVG placeholders under `src/assets/dev-placeholders/` (hardware enclosure, sensor module, circuit schematic, testing rig, mobile activity, mobile alerts).
- `README.md` / `COMPONENT_ARCHITECTURE.md`: documented that `gallery` supports any number of images and that the listing still uses only the first image as cover.

### Why only one image appeared
The data model and `ProjectDetailsLayout` already passed the full `gallery` array, and the old component already mapped over it. Most dev sample projects simply contained a single image, and the old gallery was a plain two-column grid with no prominent main image or lightbox. The new layout and varied sample data make multi-image galleries visible and testable.

### Sample gallery counts (dev only)
- 1 image: `ph-ai-01`, `ph-research-01`, `ph-other-01`, `ph-ai-02`
- 2 images: `ph-software-01`
- 3 images: `ph-hardware-01`, `ph-mobile-01`
- 5 images: `ph-hardware-02`

### Placeholder safety
- All sample records remain inside the `import.meta.env.DEV` branch in `src/data/projects.ts`.
- Placeholder SVGs remain under `src/assets/dev-placeholders/` (not `public/`) and are referenced only as dev-gated string paths.
- Production build output contains no placeholder SVGs and no sample project/placeholder strings.

### Verification (executed, passed)
- `npm run typecheck` PASS.
- `npm run lint` PASS.
- `npm run build` PASS; `dist/` contains only app assets plus logo/favicon, with no dev-placeholder media.
- `git diff --check` clean (only expected CRLF advisory warnings).

## 16. Primary and secondary project categories (2026-12-12)

### What changed
- `src/types/index.ts`: added optional `secondaryCategories?: ProjectCategory[]`. Existing `category` remains the single primary category.
- `src/data/categories.ts`: new single source of truth for category IDs, labels and descriptions, plus `isProjectCategory`, `getSecondaryCategoryLabels` and `validateProjectCategories`.
- `src/data/siteConfig.ts`: removed the old category label/description definitions; keeps site config and project-type labels.
- `src/data/projects.ts`: added DEV-only validation of primary/secondary category assignments. Assigned secondary categories to the two real multidisciplinary projects.
- `ProjectCard.tsx`: shows exactly one category label — the primary category — overlaid at the top-left of the card image. Secondary categories do not appear on cards.
- `ProjectDetailsLayout.tsx`: primary category uses the previous light outlined badge above the title; optional secondary categories appear as a restrained "Also involves" line only when present.
- `ProjectFilter.tsx` / `ProjectsPage.tsx`: read category labels from `categories.ts`; filter order comes from `categoryIds`. Category filtering remains primary-only.
- `README.md`, `DATA_MODEL.md`, `COMPONENT_ARCHITECTURE.md`: documented the primary/secondary rules.

### Category assignments
- `smart-multi-seed-planting-controller`: primary `hardware-embedded-systems`; secondary `ai-machine-learning` (ANFIS model is central to the control decisions).
- `iot-smart-livestock-collar-estrus-health-monitoring`: primary `hardware-embedded-systems`; secondaries `ai-machine-learning` and `software-development` (ML classification and the Flask/browser dashboard are significant deliverables).

### Validation
- `validateProjectCategories` runs on module load in development and reports unknown IDs, primary repeats, and duplicate secondary categories via `console.error`.
- UI helper defensively filters invalid/duplicate/primary-repeating secondary entries before display.

### Verification (executed, passed)
- `npm run typecheck` PASS.
- `npm run lint` PASS.
- `npm run build` PASS.
- `git diff --check` clean (only expected CRLF advisory warnings).
- Headless browser check: cards overlay one primary label on the image; detail pages render the light outlined primary badge and the "Also involves" line with the expected secondary labels; the category filter lists only primary categories present and its filtering logic remains primary-only.

## 17. Contact expansion and ownership disclaimer (2026-12-14)

### What changed
- `src/types/index.ts` / `src/data/siteConfig.ts`: replaced the two flat WhatsApp number strings with a single structured `contacts.numbers` array (`id`, `phone`). Official numbers are now `+2348152921626` (primary), `+2347019789973`, and `+2349152729015`. `primaryContact` is exported for the default CTA.
- `src/utils/whatsapp.ts`: added `buildTelUrl()` for direct `tel:+<number>` links; `buildWhatsAppUrl()` continues to strip formatting and build `https://wa.me/<digits>?text=...`.
- `src/pages/ContactPage.tsx`: all three numbers render as cards, each with working WhatsApp and Call actions. Email and project-enquiry CTA retained. Added the full Project Ownership & Attribution disclaimer in a dedicated section with id `project-ownership-disclaimer` (scroll-margin for the sticky header).
- `src/components/layout/Footer.tsx`: all three numbers listed once each with compact WhatsApp/Call links, plus a Project Ownership Disclaimer link to `/contact#project-ownership-disclaimer`. Existing branding/navigation preserved.
- Consumers updated to the new structured config: `HomePage`, `AboutPage`, `Navbar`, `ProjectDetailsPage`, `WhatsAppButton`.
- Docs updated: `DATA_MODEL.md`, `COMPONENT_ARCHITECTURE.md`, `README.md`.

### Verification (executed, passed)
- `npm run typecheck` PASS.
- `npm run lint` PASS.
- `npm run build` PASS.
- `git diff --check` clean (LF/CRLF advisory warnings only).
- WhatsApp URLs use digits only; tel URLs preserve the leading `+`. Actual utility output verified for all three numbers.

### Notes
- Project detail pages continue to use each project's `contribution` field; the general disclaimer complements, and does not replace, per-project attribution.
- No existing contact method removed; no dependencies added.

## 18. Contact page WhatsApp restoration and 2x2 layout (2026-12-14)

### What changed
- Confirmed official numbers and order everywhere: `+2348152921626`, `+2347019789973`, `+2349152729015`. The previously supplied alternative number was removed from the centralized config and docs.
- `src/types/index.ts` / `src/data/siteConfig.ts`: `ContactNumber` is now `{ id, phone }`; the unused display-label field was removed so no priority labels exist in the data or UI.
- `src/pages/ContactPage.tsx`: restored the former WhatsApp-only card presentation (phone icon, "WhatsApp", number, "Open chat →"). Removed the separate WhatsApp/Call buttons and priority labels. The three WhatsApp cards plus the email card now form a responsive 2x2 grid (`md:grid-cols-2`), and the section becomes two columns only at `xl` so the grid has enough width. The "Before You Message" panel is retained alongside the grid at large sizes.
- `src/components/layout/Footer.tsx`: unchanged structurally; it consumes the centralized config, so it shows all three numbers in the confirmed order and retains WhatsApp and Call actions.
- Full Project Ownership & Attribution disclaimer remains on the Contact page; the Footer link to `/contact#project-ownership-disclaimer` remains.
- Docs updated: `AGENTS.md`, `DATA_MODEL.md`, `COMPONENT_ARCHITECTURE.md`, `README.md`.

### Verification (executed, passed)
- `npm run typecheck` PASS.
- `npm run lint` PASS.
- `npm run build` PASS.
- `git diff --check` clean (LF/CRLF advisory warnings only).
- Actual utility output verified: WhatsApp URLs use digits only (`https://wa.me/2348152921626...`) and tel URLs preserve the leading `+` (`tel:+2348152921626`).
