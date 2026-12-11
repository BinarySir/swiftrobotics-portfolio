import type { ProjectCategory } from '../../types'
import { categoryLabels } from '../../data/siteConfig'

type FilterValue = 'all' | ProjectCategory
type Props = {
  value: FilterValue
  onChange: (value: FilterValue) => void
  categories: ProjectCategory[]
}

export function ProjectFilter({ value, onChange, categories }: Props) {
  const options: { value: FilterValue; label: string }[] = [
    { value: 'all', label: 'All' },
    ...categories.map((c) => ({ value: c, label: categoryLabels[c] })),
  ]
  return (
    <div className="flex flex-wrap gap-2" aria-label="Project categories">
      {options.map((option) => {
        const active = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={`rounded-md border px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyanBright ${
              active
                ? 'border-brand-dark bg-brand-dark text-white shadow-sm'
                : 'border-brand-border bg-white text-brand-muted hover:border-brand-dark/20 hover:bg-brand-lightAlt hover:text-brand-text'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
