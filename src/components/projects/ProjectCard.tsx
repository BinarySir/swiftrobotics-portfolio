import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types'
import { categoryLabels } from '../../data/categories'
import { projectTypeLabels } from '../../data/siteConfig'

export function ProjectCard({ project }: { project: Project }) {
  const image = project.gallery[0]
  return (
    <article className="group flex h-full flex-col border border-brand-border bg-white shadow-panel transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/projects/${project.slug}`} className="relative block overflow-hidden border-b border-brand-border bg-[#eef3f7]" aria-label={`View ${project.title}`}>
        <div className="aspect-[4/3] overflow-hidden">
          {image ? (
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${image.displayMode === 'contain' ? 'object-contain p-5' : 'object-cover'}`}
              style={{ objectPosition: image.position || 'center' }}
            />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center">
              <div>
                <p className="font-heading text-sm font-semibold text-brand-muted">Project image coming soon</p>
                <p className="mt-2 text-xs text-brand-muted">Visual assets will be added with the approved project record.</p>
              </div>
            </div>
          )}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
        <span className="absolute left-3 top-3 z-10 max-w-[calc(100%-1.5rem)] border border-brand-border bg-white px-2.5 py-1 text-[11px] font-semibold uppercase leading-5 tracking-[0.08em] text-brand-text">
          <span className="sr-only">Primary category: </span>
          {categoryLabels[project.category]}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em]">
          <span className="text-brand-muted">{projectTypeLabels[project.projectType]}</span>
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-brand-text">
          <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-brand-dark">{project.title}</Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-brand-muted">{project.shortDescription}</p>
        <div className="mt-auto pt-6">
          <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text transition-colors hover:text-brand-dark">
            View project <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
