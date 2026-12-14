import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Container } from '../components/common/Container'
import { ProjectDetailsLayout } from '../components/projects/ProjectDetailsLayout'
import { ProjectCard } from '../components/projects/ProjectCard'
import { getProjectBySlug, getRelatedProjects } from '../data/projects'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { primaryContact, siteConfig } from '../data/siteConfig'
import { Reveal } from '../components/common/Reveal'

export function ProjectDetailsPage() {
  const { slug = '' } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) {
    return (
      <section className="bg-brand-light">
        <Container className="py-16 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">Project not found</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-brand-text">This project isn't available.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-brand-muted">The project may have been moved, removed, or is not published.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-md bg-brand-dark px-5 py-3 text-sm font-semibold text-white hover:bg-brand-darkSoft transition-colors">
              <ArrowLeft size={16} aria-hidden="true" /> Back to projects
            </Link>
            <a href={buildWhatsAppUrl(primaryContact.phone, siteConfig.whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-md border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-text hover:border-brand-dark/20">
              Contact SwiftRobotics
            </a>
          </div>
        </Container>
      </section>
    )
  }

  const related = getRelatedProjects(project)

  return (
    <div className="bg-brand-light">
      <section className="border-b border-brand-border bg-white">
        <Container className="py-6">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-text">
            <ArrowLeft size={16} aria-hidden="true" /> Back to projects
          </Link>
        </Container>
      </section>

      {import.meta.env.DEV && project.isDevelopmentPlaceholder && (
        <Container className="pt-8">
          <p className="border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Development preview: this is a sample placeholder project used to demonstrate the details layout. It will not appear in production builds.
          </p>
        </Container>
      )}

      <section>
        <Container className="py-10 lg:py-16">
          <ProjectDetailsLayout project={project} />
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-brand-border bg-brand-lightAlt">
          <Container className="py-14 lg:py-16">
            <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">More work</p>
                <h2 className="mt-3 font-heading text-2xl font-bold text-brand-text">Related projects</h2>
              </div>
              <Link to="/projects" className="hidden items-center gap-2 text-sm font-semibold text-brand-text hover:text-brand-dark sm:inline-flex">
                All projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => <ProjectCard key={item.id} project={item} />)}
            </div>
          </Container>
        </section>
      )}
    </div>
  )
}



