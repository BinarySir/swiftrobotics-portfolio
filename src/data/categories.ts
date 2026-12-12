import type { ProjectCategory } from '../types'

export const categoryIds = [
  'software-development',
  'ai-machine-learning',
  'hardware-embedded-systems',
  'research-documentation',
  'other-engineering',
] as const satisfies readonly ProjectCategory[]

export const categoryLabels: Record<ProjectCategory, string> = {
  'software-development': 'Software Development',
  'ai-machine-learning': 'AI and Machine Learning',
  'hardware-embedded-systems': 'Hardware and Embedded Systems',
  'research-documentation': 'Research and Technical Documentation',
  'other-engineering': 'Other Engineering Projects',
}

export const categoryDescriptions: Record<ProjectCategory, string> = {
  'software-development': 'Web, mobile, desktop, backend systems, and integrations.',
  'ai-machine-learning': 'Data pipelines, model development, deployment, and AI integration.',
  'hardware-embedded-systems': 'Embedded systems, electronics, IoT, and hardware-software integration.',
  'research-documentation': 'Technical research, analysis, reports, and structured documentation.',
  'other-engineering': 'Engineering projects, prototyping, testing, and system integration.',
}

export function isProjectCategory(value: string): value is ProjectCategory {
  return (categoryIds as readonly string[]).includes(value)
}

export function getSecondaryCategoryLabels(project: {
  category: ProjectCategory
  secondaryCategories?: ProjectCategory[]
}): string[] {
  const labels: string[] = []
  const seen = new Set<ProjectCategory>()

  for (const category of project.secondaryCategories ?? []) {
    if (!isProjectCategory(category) || category === project.category || seen.has(category)) continue
    seen.add(category)
    labels.push(categoryLabels[category])
  }

  return labels
}

export function validateProjectCategories(
  projects: ReadonlyArray<{
    slug: string
    category: ProjectCategory
    secondaryCategories?: ProjectCategory[]
  }>,
): string[] {
  const issues: string[] = []

  for (const project of projects) {
    if (!isProjectCategory(project.category)) {
      issues.push(`${project.slug}: primary category "${project.category}" is not a valid category ID.`)
    }

    const seen = new Set<string>()
    for (const category of project.secondaryCategories ?? []) {
      if (!isProjectCategory(category)) {
        issues.push(`${project.slug}: secondary category "${category}" is not a valid category ID.`)
        continue
      }
      if (category === project.category) {
        issues.push(`${project.slug}: secondary categories repeat the primary category "${category}".`)
      }
      if (seen.has(category)) {
        issues.push(`${project.slug}: duplicate secondary category "${category}".`)
      }
      seen.add(category)
    }
  }

  return issues
}
