import type { ReactNode } from 'react'
import type { Project } from '../../types'
import { categoryLabels, getSecondaryCategoryLabels } from '../../data/categories'
import { projectTypeLabels, siteConfig } from '../../data/siteConfig'
import { ProjectGallery } from './ProjectGallery'
import { WhatsAppButton } from '../common/WhatsAppButton'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-brand-border py-8">
      <h2 className="font-heading text-xl font-bold text-brand-text">{title}</h2>
      <div className="mt-4 text-base leading-7 text-brand-muted">{children}</div>
    </section>
  )
}

export function ProjectDetailsLayout({ project }: { project: Project }) {
  const message = `${siteConfig.whatsappMessages.projectEnquiry} Project: ${project.title}.`
  const secondaryCategoryLabels = getSecondaryCategoryLabels(project)
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em]">
          <span className="max-w-full border border-brand-border bg-white px-2.5 py-1 leading-5 text-brand-text">
            <span className="sr-only">Primary category: </span>
            {categoryLabels[project.category]}
          </span>
          <span className="text-brand-muted">{projectTypeLabels[project.projectType]}</span>
        </div>
        {secondaryCategoryLabels.length > 0 && (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-brand-muted">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">Also involves</span>
            <span aria-hidden="true" className="h-px w-4 bg-brand-border" />
            <span className="font-medium text-brand-text">{secondaryCategoryLabels.join(' · ')}</span>
          </p>
        )}
        <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight text-brand-text sm:text-5xl">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-brand-muted">{project.shortDescription}</p>

        <Section title="Overview"><p>{project.overview}</p></Section>
        {project.problem && <Section title="Problem"><p>{project.problem}</p></Section>}
        {project.solution && <Section title="Solution"><p>{project.solution}</p></Section>}
        {project.objectives && project.objectives.length > 0 && (
          <Section title="Objectives">
            <ul className="list-disc space-y-2 pl-5 marker:text-brand-cyan">{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
          </Section>
        )}
        {project.features.length > 0 && (
          <Section title="Key features">
            <ul className="list-disc space-y-2 pl-5 marker:text-brand-cyan">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
          </Section>
        )}
        {project.gallery.length > 0 && (
          <Section title="Gallery">
            <ProjectGallery images={project.gallery} title={project.title} />
          </Section>
        )}
        <Section title="SwiftRobotics contribution"><p>{project.contribution}</p></Section>
      </div>

      <aside className="border border-brand-border bg-white p-6 shadow-panel lg:sticky lg:top-24">
        <div aria-hidden="true" className="mb-5 h-px w-10 bg-brand-cyan/60" />
        {project.technologies.length > 0 && (
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-brand-muted">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="border border-brand-border bg-brand-lightAlt px-3 py-1.5 text-xs font-medium text-brand-text">{tech}</li>
              ))}
            </ul>
          </div>
        )}
        {(project.demoUrl || project.githubUrl || project.documentationUrl) && (
          <div className="mt-8 border-t border-brand-border pt-6">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-brand-muted">Links</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {project.demoUrl && <li><a className="font-medium text-brand-text underline decoration-brand-border underline-offset-4 transition-colors hover:decoration-brand-cyan" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo</a></li>}
              {project.githubUrl && <li><a className="font-medium text-brand-text underline decoration-brand-border underline-offset-4 transition-colors hover:decoration-brand-cyan" href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source code</a></li>}
              {project.documentationUrl && <li><a className="font-medium text-brand-text underline decoration-brand-border underline-offset-4 transition-colors hover:decoration-brand-cyan" href={project.documentationUrl} target="_blank" rel="noopener noreferrer">Documentation</a></li>}
            </ul>
          </div>
        )}
        <div className="mt-8 border-t border-brand-border pt-6">
          <p className="text-sm leading-6 text-brand-muted">Need something similar or want to discuss this project?</p>
          <WhatsAppButton className="mt-4 w-full" label="Discuss this project" message={message} />
        </div>
      </aside>
    </div>
  )
}
