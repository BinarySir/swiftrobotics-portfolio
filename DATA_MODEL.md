# SwiftRobotics — Data Model and Content Rules

## 1. General rules

- Use TypeScript types for all structured site content.
- Keep data separate from presentation.
- Use stable IDs and URL-safe slugs.
- Only published records appear on the public site.
- Do not invent real-world content to fill optional fields.
- Optional fields must be omitted when unknown; the UI must handle their absence.

## 2. Project categories and project types

```ts
export type ProjectCategory =
  | "software-development"
  | "ai-machine-learning"
  | "hardware-embedded-systems"
  | "research-documentation"
  | "other-engineering";

export type ProjectType =
  | "team"
  | "collaborative"
  | "assisted";

export type ImageFit = "contain" | "cover";
```

Category labels should be defined centrally, not repeatedly hardcoded in components.

## 3. Project image structure

```ts
export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  displayMode: ImageFit;
  aspectRatio?: string;
  position?: string;
};
```

Use `contain` for most screenshots and diagrams. Use portrait ratios for mobile screenshots. Use `cover` for suitable hardware photography only when cropping does not remove important information.

## 4. Project structure

```ts
export type Project = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  projectType: ProjectType;
  shortDescription: string;
  overview: string;
  problem?: string;
  solution?: string;
  objectives?: string[];
  technologies: string[];
  features: string[];
  gallery: ProjectImage[];
  demoUrl?: string;
  githubUrl?: string;
  documentationUrl?: string;
  contribution: string;
  featured: boolean;
  published: boolean;
};
```

Rules:
- `slug` must be unique.
- `category` is the single primary category and must be one of the IDs in `src/data/categories.ts`.
- `secondaryCategories` is optional. Every entry must be a valid category ID, must not repeat the primary category, and must not contain duplicates.
- Only add a secondary category when another discipline is meaningfully involved in the project, not merely because a related technology appears in the stack.
- `featured: true` is valid only when `published: true`.
- `contribution` must accurately describe SwiftRobotics' role.
- Only include demo/GitHub/documentation links that are real and authorized for public access.
- Do not expose private repositories or confidential client/student information.
- The detail page must gracefully omit `problem`, `solution`, `objectives` and external links when absent.
- Plan for 6–10 real initial projects, but do not create fictional portfolio entries. Use clearly labelled development fixtures only if needed to test layouts, and keep them unpublished.

## 5. Service structure

```ts
export type Service = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  capabilities: string[];
  icon: string;
  published: boolean;
};
```

The service offering should cover:
- Software development: web, mobile, desktop, backend systems/APIs and integrations.
- AI and machine learning: data collection, labelling/annotation, dataset preparation, model training/evaluation/deployment and hardware integration.
- Hardware and embedded systems: embedded systems, microcontrollers, electronics, prototyping, IoT and hardware/software integration.
- Engineering projects and prototyping: development, prototype implementation, system integration, testing and troubleshooting.
- Research and technical documentation: research/project planning, technical writing/reports, system analysis/design documentation and legitimate academic project guidance.

Research and technical documentation must appear both as a service and as a project portfolio category.

## 6. Team structure

```ts
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  bio?: string;
  image?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  published: boolean;
};
```

Team profiles appear on the About page only. Publish only approved names, bios, photographs and links.

## 7. Central site configuration

Use a central `siteConfig.ts` with a shape similar to:

```ts
export type ContactNumber = {
  id: string;
  phone: string; // display/international format, e.g. +234...
};

export type SiteConfig = {
  name: string;
  tagline: string;
  logoPath: string;
  contacts: {
    numbers: ContactNumber[];
  };
  whatsappMessages: {
    general: string;
    projectEnquiry: string;
  };
  email?: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    instagram?: string;
    facebook?: string;
  };
};
```

Initial approved values:
- `name`: `SwiftRobotics`
- `tagline`: `Turning Ideas Into Practical Technology Solutions.`
- `logoPath`: `src/assets/logo/swiftrobotics-logo.webp` after placing the supplied original logo there. The supplied file is a 640 × 640 RGB WebP with a black background (not transparent); preserve it and use it proportionally.
- `contacts.numbers` (each supports WhatsApp and telephone links), in this order:
  1. `+2348152921626` (primary / default CTA)
  2. `+2347019789973`
  3. `+2349152729015`
- Domain: none acquired yet; do not add a fictional URL.
- Email and social links: omit until supplied and verified.

Example message templates may be authored as editable copy, but should not imply a specific service, price or promise that has not been approved.

## 8. Category metadata

Create a central category definition containing each category's stable ID, display label and optional short description. Use the same metadata for project filters, project cards and service references to prevent label drift.

## 9. Publishing and integrity

- Unpublished records are excluded from all public queries and routes.
- If an unpublished slug is requested directly, render Not Found.
- Never fabricate clients, testimonials, metrics, outcomes, credentials, certificates or team details.
- Clearly distinguish team-developed, collaborative and assisted work.
- Get appropriate permission before publishing collaborative/assisted work.
- Student-facing language must support legitimate learning, guidance, implementation assistance, debugging and documentation—not academic dishonesty.
