import { Code2, BrainCircuit, Cpu, Wrench, FileText, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../../types'

const icons = { Code2, BrainCircuit, Cpu, Wrench, FileText } as const

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon as keyof typeof icons] ?? Code2
  return (
    <article className="group relative flex h-full flex-col border border-brand-border bg-white p-6 shadow-panel transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand-cyan/50 via-brand-cyan/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-brand-darkAlt text-brand-cyan ring-1 ring-white/5">
          <Icon size={22} aria-hidden="true" />
        </span>
      </div>
      <h3 className="mt-6 font-heading text-xl font-bold text-brand-text">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-brand-muted">{service.description}</p>
      <ul className="mt-5 space-y-2 text-sm leading-6 text-brand-muted">
        {service.capabilities.slice(0, 4).map((item) => (
          <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1 w-1 flex-none rounded-full bg-brand-cyan/80" /><span>{item}</span></li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text transition-colors hover:text-brand-dark">
          Enquire <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  )
}
