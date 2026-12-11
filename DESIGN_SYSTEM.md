# SwiftRobotics â€” Design System

## 1. Design direction

**Hybrid dark/light, premium and minimal, balanced content density.**

Use a dark hero and selected brand sections, with light content-heavy sections and project pages. The experience should feel like a credible multidisciplinary engineering and technology teamâ€”not a generic AI landing-page template.

## 2. Provisional design tokens

These are initial values and may be refined after reviewing the supplied original logo in the rendered interface. Keep tokens centralized and consistent.

| Token | Value | Intended use |
|---|---|---|
| Dark primary | `#090D14` | Hero, dark sections |
| Dark secondary | `#171E29` | Dark cards/surfaces |
| Cyan accent | `#00D9EE` | Primary highlights, selected CTAs |
| Light background | `#F5F7FA` | Main light sections |
| White surface | `#FFFFFF` | Cards and content surfaces |
| Primary text | `#111827` | Main light-background text |
| Secondary text | `#64748B` | Supporting copy |
| Border | `#E2E8F0` | Dividers and card outlines |

Treat these as provisional until checked in the rendered interface against the supplied original logo. Avoid introducing many competing accent colors.

## 3. Typography

- Headings: **Manrope**
- Body/UI: **Inter**
- Use a clear, consistent type scale with restrained weight variation.
- Keep paragraphs readable and line lengths comfortable.
- Use responsive typography rather than oversized headings on small screens.
- Load fonts efficiently and provide sensible fallback stacks.

## 4. Layout and spacing

- Use a consistent responsive page container.
- Establish a spacing scale and reuse it.
- Maintain clear separation between sections without excessive empty space.
- Align section headings, cards and content to a coherent grid.
- Use balanced density: enough explanation to establish credibility without overwhelming visitors.
- Ensure mobile layouts stack naturally and retain comfortable touch targets.

## 5. Color and surface rules

- Dark hero and selected brand sections; light backgrounds for most information-heavy content.
- Cyan is a selective accent, not a background color for every section.
- Use strong contrast for text and controls.
- Use subtle borders and restrained shadows.
- Avoid excessive gradients, glassmorphism, glowing effects and decorative noise.
- Do not rely on color alone to communicate status or meaning.

## 6. Buttons and interaction

Define consistent button variants:
- Primary: high-contrast cyan-accent action.
- Secondary: restrained outlined or neutral action.
- Text/link: for low-emphasis navigation actions.

Every button must have a real action, a clear label, hover/focus/active states and a visible keyboard focus indicator. Ensure touch targets are comfortable on mobile.

## 7. Navigation

- Keep primary navigation concise and predictable: Home, Projects, About, Contact.
- Make the primary enquiry/WhatsApp action easy to find without overwhelming the header.
- Mobile navigation must be keyboard accessible, clearly open/close, and close after navigation.
- Indicate the current route accessibly.
- Avoid nested navigation unless necessary.

## 8. Cards and content sections

- Use consistent card padding, border radius, border and hover behavior.
- Project cards should prioritize image, title, category, concise summary and a clear detail action.
- Service cards should explain capabilities in plain language.
- Do not use hover-only information; essential content must be available on touch and keyboard.
- Avoid making every section a card. Use open layouts where they improve clarity.

## 9. Image presentation

Project media has varied shapes and purposes:
- Software screenshots: usually `contain`, preserving the full interface.
- Mobile screens: portrait aspect ratio, no forced landscape crop.
- Hardware photographs: `cover` can be used where cropping is safe; configure object position per image.
- AI/ML results: `contain` where annotations or labels are important.
- Diagrams: preserve full proportions and never clip meaningful labels.

Support per-image `displayMode`, optional `aspectRatio`, and `position`. Use responsive containers, reserve layout space, lazy-load appropriate below-fold images and provide useful alt text/fallbacks. Galleries should use mixed layouts where appropriate.

## 10. Motion

- Keep transitions subtle and purposeful.
- Do not animate content in ways that delay access or distract from reading.
- Respect `prefers-reduced-motion`.
- Avoid parallax and complex motion unless a real usability benefit is demonstrated.

## 11. Accessibility and quality

- Semantic landmarks and heading order.
- Sufficient text and control contrast.
- Keyboard-operable navigation, filters, links and controls.
- Visible focus states.
- Form labels and helpful error messages if a real form is later approved.
- Descriptive alt text for meaningful imagery; decorative images should not add redundant screen-reader content.
- Test layouts at narrow mobile, tablet and desktop widths.

## 12. Brand asset status

The original SwiftRobotics logo has now been supplied as `swiftrobotics-logo.webp` (640 Ã— 640, RGB). It has a black background and no transparency. Preserve the original file and proportions; use `object-fit: contain`. Prefer dark brand surfaces so the black background integrates naturally. Avoid displaying it as a black square on a light background unless intentional and approved. Keep the asset path centralized. Do not redraw, recolor, distort or crop the logo. The cyan mark supports the provisional accent, but verify contrast and token values in the rendered UI.

## 13. Distinctive, non-template visual quality

The site must feel intentionally art-directed for SwiftRobotics, not like a generic AI-generated landing page. The premium/minimal direction is a quality constraint, not permission to produce a predictable template.

- Establish a distinctive but restrained layout language through typography, spacing, image composition and section rhythm.
- Use asymmetry or varied section composition only where it improves hierarchy and storytelling.
- Avoid repeating the same centered heading plus three cards pattern across the whole site.
- Do not use decorative gradients, glows, glass cards, abstract blobs, floating shapes or meaningless technical motifs as filler.
- Avoid generic innovation slogans and unsupported marketing claims.
- Let authentic engineering work, project imagery and clear explanations create visual interest.
- Do not use fabricated screenshots, device mockups, team portraits, testimonials, metrics or client logos.
- If real project assets are not yet available, use clearly marked development placeholders that cannot be mistaken for published work.
- Use icons only when they clarify meaning; do not use emoji as decoration.
- Give each page a composition suited to its content while maintaining a consistent design system.
- Design mobile layouts intentionally, including text wrapping, image proportions, spacing and navigationâ€”not simply by stacking desktop elements.

Before approval, inspect the running site at desktop, tablet and mobile sizes. Review hierarchy, spacing, typography, alignment, image crops, responsive behavior, interaction states and whether the site feels credible and specific to SwiftRobotics.

## 14. Visual refinement pass (implemented)

- Main accent softened to #35B9C7 (rand.cyan); bright cyan #00D9EE (rand.cyanBright) reserved for important CTAs/highlights.
- Dark surfaces use subtle depth: section-dark / section-dark-alt, radial lighting, faint grid overlay, fine white borders, and selective translucent panels.
- Light sections use rand.lightAlt, soft panel shadows (shadow-panel / shadow-lift), and restrained hover lift.
- Motion: Reveal/useReveal intersection fade-up, short transitions, hero ambient loat-slow/pulse-line; all non-essential motion disabled by prefers-reduced-motion.
- Shared CTA styling centralized in Button/WhatsAppButton; important CTAs use bright cyan with dark text.
