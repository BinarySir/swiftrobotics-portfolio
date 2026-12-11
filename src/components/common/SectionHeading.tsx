import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}>

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'light', className = '', as: Tag = 'h2' }: Props) {
  const center = align === 'center'
  const dark = tone === 'dark'
  return (
    <div className={`${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`.trim()}>
      {eyebrow && (
        <p className={`eyebrow ${center ? 'justify-center' : ''} ${dark ? 'text-brand-cyanSoft' : 'text-brand-muted'}`}>
          {eyebrow}
        </p>
      )}
      <Tag className={`mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl ${dark ? 'text-white' : 'text-brand-text'}`}>
        {title}
      </Tag>
      {description && (
        <p className={`mt-4 text-base leading-7 ${dark ? 'text-slate-300' : 'text-brand-muted'}`}>{description}</p>
      )}
    </div>
  )
}
