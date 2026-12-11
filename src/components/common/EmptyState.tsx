import type { ReactNode } from 'react'

type Props = {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: Props) {
  return (
    <div className="border border-brand-border bg-white px-6 py-12 text-center shadow-panel sm:px-10">
      <div aria-hidden="true" className="mx-auto mb-4 h-px w-12 bg-brand-cyan/50" />
      <p className="font-heading text-xl font-bold text-brand-text">{title}</p>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-brand-muted">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  )
}
