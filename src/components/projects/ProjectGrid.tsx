import type { Project } from '../../types'
import { ProjectCard } from './ProjectCard'
import { EmptyState } from '../common/EmptyState'

export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <EmptyState title="No projects to show yet" description="Published projects will appear here once approved content and media are available." />
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
