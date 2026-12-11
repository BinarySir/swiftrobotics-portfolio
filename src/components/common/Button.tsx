import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark'
type Size = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyanBright disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-[#2be6f7]/80 text-[#062a30] hover:bg-[#2be6f7] active:bg-[#1fd5e5]',
  secondary: 'border border-white/20 text-white hover:bg-white/[0.06] hover:border-white/35 active:bg-white/10',
  ghost: 'text-brand-text hover:bg-brand-dark/[0.04] active:bg-brand-dark/[0.08]',
  dark: 'bg-brand-dark text-white hover:bg-brand-darkSoft active:bg-black border border-white/10',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-3 text-sm',
  sm: 'px-4 py-2.5 text-sm',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }
type ButtonAsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined }
type ButtonAsLink = Common & Omit<LinkProps, 'className'> & { to: string; href?: undefined }
type ButtonAsAnchor = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined }
export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary'
  const size = props.size ?? 'md'
  const className = props.className ?? ''
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim()
  if ('to' in props && props.to) {
    const p = props as ButtonAsLink
    return <Link to={p.to} className={classes} replace={p.replace} state={p.state} onClick={p.onClick} aria-label={p['aria-label']}>{p.children}</Link>
  }
  if ('href' in props && props.href) {
    const p = props as ButtonAsAnchor
    const external = p.href.startsWith('http')
    return <a href={p.href} className={classes} target={p.target ?? (external ? '_blank' : undefined)} rel={p.rel ?? (external ? 'noopener noreferrer' : undefined)} onClick={p.onClick} aria-label={p['aria-label']}>{p.children}</a>
  }
  const p = props as ButtonAsButton
  return <button type={p.type ?? 'button'} className={classes} onClick={p.onClick} disabled={p.disabled} aria-label={p['aria-label']} aria-expanded={p['aria-expanded']} aria-controls={p['aria-controls']}>{p.children}</button>
}
