import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Container } from '../components/common/Container'
import { PageHero } from '../components/common/PageHero'
import { ProjectGrid } from '../components/projects/ProjectGrid'
import { ProjectFilter } from '../components/projects/ProjectFilter'
import { EmptyState } from '../components/common/EmptyState'
import { Reveal } from '../components/common/Reveal'
import { getVisibleProjects } from '../data/projects'
import { categoryLabels } from '../data/siteConfig'
import type { ProjectCategory } from '../types'

type FilterValue = 'all' | ProjectCategory

export function ProjectsPage() {
  const all = getVisibleProjects()
  const [filter, setFilter] = useState<FilterValue>('all')
  const [query, setQuery] = useState('')

  const categories = useMemo(() => {
    const set = new Set<ProjectCategory>()
    for (const p of all) set.add(p.category)
    const order: ProjectCategory[] = ['software-development', 'ai-machine-learning', 'hardware-embedded-systems', 'research-documentation', 'other-engineering']
    return order.filter((c) => set.has(c))
  }, [all])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter((p) => {
      const matchesCategory = filter === 'all' || p.category === filter
      const haystack = [p.title, p.shortDescription, p.overview, categoryLabels[p.category], ...p.technologies, ...p.features].join(' ').toLowerCase()
      const matchesQuery = !q || haystack.includes(q)
      return matchesCategory && matchesQuery
    })
  }, [all, filter, query])

  const hasActiveFilters = filter !== 'all' || query.trim().length > 0

  return (
    <div>
      <PageHero
        eyebrow="Projects"
        title="Work built across disciplines."
        description="A selection of software, AI/ML, hardware, prototyping, and documentation work. Each project shows the problem, the approach, and SwiftRobotics' role."
      />

      <section className="bg-brand-light">
        <Container className="py-12 lg:py-16">
          {import.meta.env.DEV && all.some((p) => p.isDevelopmentPlaceholder) && (
            <p className="mb-8 border border-amber-200/80 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Development preview: sample placeholder projects are shown locally so the full portfolio layout can be evaluated. Placeholder records are excluded from production builds.
            </p>
          )}

          <Reveal>
            <div className="flex flex-col gap-5 border-b border-brand-border pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-text">Browse projects</p>
                <p className="mt-1 text-sm text-brand-muted">Filter by category or search by keyword.</p>
              </div>
              <label className="relative block w-full max-w-sm">
                <span className="sr-only">Search projects</span>
                <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects"
                  className="w-full rounded-md border border-brand-border bg-white py-3 pl-10 pr-4 text-sm text-brand-text placeholder:text-slate-400 shadow-sm transition-colors focus:border-brand-cyan/40 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                />
              </label>
            </div>
          </Reveal>

          <div className="mt-6">
            <ProjectFilter value={filter} onChange={setFilter} categories={categories} />
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 text-sm text-brand-muted">
            <p>{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
            {hasActiveFilters && (
              <button type="button" onClick={() => { setFilter('all'); setQuery('') }} className="font-medium text-brand-text underline decoration-brand-border underline-offset-4 transition-colors hover:decoration-brand-cyan">
                Clear filters
              </button>
            )}
          </div>

          <div className="mt-6">
            {filtered.length > 0 ? (
              <ProjectGrid projects={filtered} />
            ) : (
              <EmptyState
                title="No projects match this filter"
                description="Try a different category or search term. You can also clear filters to see all published projects."
                action={<button type="button" onClick={() => { setFilter('all'); setQuery('') }} className="rounded-md bg-brand-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-darkSoft">Clear filters</button>}
              />
            )}
          </div>
        </Container>
      </section>
    </div>
  )
}
