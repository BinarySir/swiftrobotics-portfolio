# SwiftRobotics — AI Agent Instructions

## 1. Project mission

Build a polished, responsive, easy-to-use portfolio and service website for **SwiftRobotics**, a multidisciplinary technology and engineering team.

The website must communicate practical technical capability to students, businesses, professional clients, collaborators, and engineering organizations. Student project support is an important market, but SwiftRobotics must not be presented as exclusively a student-project service.

Provisional positioning:
> Turning Ideas Into Practical Technology Solutions.

## 2. Source of truth and priority

Follow these documents together:
- `SWIFTROBOTICS_MASTER_PROMPT.md` — full product brief and implementation requirements.
- `DESIGN_SYSTEM.md` — visual language and UI rules.
- `COMPONENT_ARCHITECTURE.md` — reusable component boundaries.
- `DATA_MODEL.md` — content schemas and data rules.
- `PROJECT_STATUS.md` — current progress, known issues and next actions.

If a decision is unclear, inspect the existing codebase and these documents before asking. Do not silently change approved decisions. A technically superior alternative may be proposed when it has a clear, material benefit; explain the trade-off and obtain approval before changing a major architectural or product decision.

## 3. Technical stack

Use the approved MVP stack:
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- GitHub
- Vercel

Use compatible, stable dependencies. Avoid adding libraries unless they solve a real need. No backend or database is required for this MVP.

## 4. Product scope

Build these pages:
1. Home
2. Projects
3. Project Details (one reusable dynamic template)
4. About
5. Contact
6. Not Found (404)

Project categories:
- Software Development
- AI and Machine Learning
- Hardware and Embedded Systems
- Research and Technical Documentation
- Other Engineering Projects

Project types:
- Team / independently developed
- Collaborative
- Assisted

Team profiles belong on the About page only. Do not create a separate Team page or individual team pages.

Do not add authentication, an admin dashboard, payments, client portals, tracking systems, a blog, or other out-of-scope features without explicit approval.

## 5. Business and content facts

### Contact configuration
- Official contact numbers, in order:
  1. `+2348152921626`
  2. `+2347019789973`
  3. `+2349152729015`
- Store all three centrally in `siteConfig.ts`; do not scatter numbers through components.
- Use the first number as the primary/default WhatsApp CTA and expose the others as alternate contacts.
- Convert numbers to WhatsApp URL format by removing the leading `+` and any formatting characters. Do not alter the underlying numbers.
- Use clear, prefilled message templates appropriate to general enquiries and project enquiries.
- Do not invent an email address, social account, street address, or other contact detail.

### Domain and logo
- No domain has been acquired yet. Do not invent one or hardcode a fictional production domain.
- The user has supplied the original SwiftRobotics logo as `swiftrobotics-logo.webp` (640 × 640, RGB).
- The supplied WebP has a black background; do not describe it as transparent or assume an alpha channel.
- Place the supplied asset in `src/assets/logo/swiftrobotics-logo.webp` and centralize its path in `siteConfig.ts`.
- Use the image proportionally with `object-fit: contain`; never stretch, crop or redraw the mark.
- The black background makes this version most suitable for dark brand surfaces. Check how it sits in the header and footer; avoid placing it on a light surface where the black square looks accidental.
- If a transparent/light-background variant is needed, ask the user for one or obtain approval before editing the logo.
- Keep the original supplied file intact.

### Initial portfolio
- Plan for 6–10 initial projects.
- Do not invent project titles, descriptions, results, client names, images, technologies, links, testimonials, metrics or contributions.
- Until the real project content is supplied, use clearly labelled development placeholders and ensure unpublished projects never appear publicly.

## 6. Data and content rules

- Separate content data from presentation.
- Centralize content in the files described in `DATA_MODEL.md`.
- Only projects with `published: true` may appear publicly.
- Featured projects must also be published.
- Project detail pages must be generated from the shared project data and reusable template.
- Optional sections must be hidden when their data is absent; do not render empty headings or fake content.
- Preserve accurate project attribution. Clearly distinguish team, collaborative and assisted work.
- Obtain permission before publishing assisted or collaborative work where required.
- Never expose private student/client data, unauthorized source code or confidential information.
- Describe student support as legitimate guidance, design, implementation assistance, debugging, research support and documentation—not dishonest academic work or guaranteed submission-ready work that violates institutional rules.

## 7. UI and accessibility standards

- Mobile-first responsive design.
- Clear information hierarchy and intuitive navigation.
- Readable typography, consistent spacing and visible focus states.
- Use semantic HTML and accessible labels.
- All interactive controls must work; do not ship decorative controls that imply functionality.
- Use descriptive alt text for meaningful images.
- Respect reduced-motion preferences.
- Avoid excessive animation, gradients, glass effects, visual clutter and generic template styling.
- Provide useful empty states, a custom 404 and sensible fallbacks.

## 8. Image and media rules

- Never stretch or distort images.
- Preserve natural aspect ratios and select `contain` or `cover` per image.
- Web/app screenshots and diagrams generally use `contain`.
- Mobile screenshots retain portrait proportions.
- Hardware photography may use `cover` when appropriate, with intentional object positioning.
- AI/ML outputs should use `contain` when labels or detection boxes matter.
- Support per-image alt text, caption, display mode, aspect ratio and object position.
- Use responsive image sizing, reserve layout space, lazy-load suitable below-the-fold media and provide fallbacks.
- Mixed project galleries should adapt to media type rather than force every image into one crop.

## 9. Engineering workflow

1. Inspect the repository before modifying anything.
2. Report the existing structure, dependencies, scripts, implementation state and risks.
3. Read all project documentation.
4. Identify missing content/assets and mark them as blockers or placeholders.
5. Present a concise implementation plan before substantial changes.
6. Implement in small, verifiable phases.
7. Avoid broad rewrites and avoid overwriting working code without a reason.
8. Run type checking, linting (if configured), tests (if configured) and production build.
9. Fix errors introduced by the implementation.
10. Update `PROJECT_STATUS.md` after each meaningful phase.

## 10. OpenCode session discipline

- Use one primary build session as the source of truth.
- Use read-only exploration/review agents for bounded audits when useful.
- Do not have multiple agents edit the same files concurrently.
- Subagents do not bypass provider usage limits and may consume additional usage.
- Keep tasks narrow and self-contained.
- Before context compaction or a new session, ensure decisions, progress, changed files, known issues and next actions are recorded in project documentation.

## 11. Definition of done

The MVP is ready for deployment preparation when:
- All approved pages and routes work.
- Navigation and mobile menu work.
- Project listing, category filters and project detail routes work.
- Unpublished projects are excluded.
- Missing optional project fields do not break layouts.
- WhatsApp CTAs use the configured numbers and correct message templates.
- Images preserve proportions and have suitable fallbacks.
- Contact details and project content are real or explicitly labelled placeholders.
- 404, metadata, favicon and responsive states are handled.
- No material console errors or broken internal links remain.
- Typecheck/lint/tests/build pass where configured.
- Vercel SPA deep-link handling is configured.
- Documentation and README reflect the actual implementation.

Do not claim a deployment or external integration is complete unless it has actually been performed and verified.

## 12. Anti-template / human-crafted design standard (non-negotiable)

The finished website must **not look AI-generated, auto-generated, or like a generic website template**. It should feel like a deliberately art-directed, professionally designed website created for the real SwiftRobotics team.

Do not interpret this as adding visual effects. The goal is specificity, credibility, restraint and craft—not decoration.

### Design with a clear point of view
- Build a recognizable visual identity around SwiftRobotics' multidisciplinary engineering work.
- Make deliberate decisions about layout, typography, spacing, image treatment, section rhythm and hierarchy.
- Use the approved premium/minimal hybrid dark-light direction as the foundation, but give the site its own coherent character.
- Let real project media and technical work provide visual interest; do not compensate for missing content with decorative graphics.
- Avoid the familiar AI landing-page formula: oversized generic headline, gradient glow, floating glass cards, random blobs, repeated icon-card grids, endless centered sections and identical layouts on every page.
- Avoid generic claims such as “Innovating the future”, “Revolutionizing technology”, “Where innovation meets excellence” or “Empowering tomorrow” unless the user explicitly supplies and approves them.
- Write concise, specific, credible copy grounded in the services and actual work SwiftRobotics provides. Never invent achievements, client outcomes or proof.

### Avoid common AI-generated visual signals
Do not use these by default:
- Purple/blue/pink gradients or glowing cyan gradients everywhere.
- Glassmorphism, excessive blur, neon outlines or glowing borders.
- Random abstract blobs, orbit graphics, floating spheres, fake dashboards or meaningless circuit-board decorations.
- Excessive rounded pills, oversized border radii or every element inside a card.
- Repeated three-column cards for every section.
- Huge empty hero areas or arbitrary whitespace that pushes useful information below the fold.
- Excessive animation, scroll effects, parallax, animated counters or motion with no user benefit.
- Stock imagery that does not represent SwiftRobotics' actual work.
- Emoji as a substitute for considered iconography.
- Fake testimonials, client logos, statistics, badges, awards or partner strips.
- Placeholder copy that accidentally ships to production.

These treatments are not absolutely forbidden when a specific use is justified, but they must never be added merely because they are fashionable or easy for an AI to generate.

### Use authentic content and media
- Prioritize real project screenshots, hardware photos, prototype images, diagrams and team-approved photographs.
- Do not fabricate project screenshots, product interfaces, hardware builds, team portraits or evidence of completed work.
- When actual media is not available, use a restrained, clearly labelled placeholder in development only. Keep placeholder content unpublished or ensure it cannot be mistaken for a real project.
- Never use generated imagery to imply that SwiftRobotics built a device, application or system that it did not build.
- Keep project descriptions concrete: explain the problem/context, what was built or supported, the technologies involved and SwiftRobotics' actual contribution.

### Make each page purposeful
- Home should quickly establish who SwiftRobotics is, what it can do, who it serves and how to make contact.
- Projects should prioritize browsing real work and understanding the team's contribution.
- Project detail pages should make technical work understandable through clear storytelling, useful media and scannable sections.
- About should communicate the team's real identity, mission and people without fabricated corporate language.
- Contact should make the next step obvious and frictionless, especially through WhatsApp.
- Do not force the same section pattern or card layout onto every page. Vary composition where it improves the content and navigation.

### Craft and implementation quality
- Treat responsive layouts as designed experiences, not desktop layouts mechanically stacked on mobile.
- Check line lengths, alignment, vertical rhythm, image crops, card heights, text wrapping, focus states and touch targets.
- Ensure hover states are subtle and useful; never make essential content hover-only.
- Use consistent icon stroke weight and size. Prefer Lucide React icons used sparingly and meaningfully.
- Use motion only to clarify state or add restrained feedback. Respect reduced-motion settings.
- Keep transitions quick and subtle. Avoid animation that delays reading or interaction.
- Build polished loading, empty, error and not-found states where applicable.
- Check all pages together for visual consistency while preserving page-specific composition.

### Required visual review before calling the UI complete
Review the actual running site at desktop, tablet and mobile widths. Do not rely only on code inspection.

Evaluate:
1. Does the site look like a distinctive SwiftRobotics brand rather than a generic template?
2. Is the first screen clear, credible and useful?
3. Are the content hierarchy and calls to action obvious?
4. Do real project images and descriptions carry the story?
5. Are there repeated layouts or decorative elements that add no value?
6. Does every page have a composition suited to its purpose?
7. Does mobile feel intentionally designed and easy to navigate?
8. Are there any fake claims, fake content, fake metrics or accidental placeholders?
9. Are spacing, typography, contrast, alignment and image behavior polished?
10. Would a prospective student, business client or technical collaborator trust the presentation?

If any answer reveals a weakness, improve it before declaring the design complete. Do not claim “not AI-generated” as a guarantee; instead, demonstrate deliberate design decisions, authentic content and careful quality review.
