import type { ReactNode } from 'react'
import { Container } from './Container'

type Props = {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
  aside?: ReactNode
}

export function PageHero({ eyebrow, title, description, actions, aside }: Props) {
  return (
    <section className="section-dark relative overflow-hidden border-b border-white/10 text-white">
      <div aria-hidden="true" className="grid-overlay pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />
      <Container className={`relative grid gap-10 py-14 sm:py-16 lg:py-20 ${aside ? 'lg:grid-cols-[1.1fr_0.9fr] lg:items-end' : ''}`}>
        <div>
          {eyebrow && <p className="eyebrow text-brand-cyanSoft">{eyebrow}</p>}
          <h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{description}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="dark-panel relative p-6 sm:p-8">{aside}</div>}
      </Container>
    </section>
  )
}
