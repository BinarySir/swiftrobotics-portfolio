import { NavLink } from 'react-router-dom'
import { Container } from '../common/Container'
import { siteConfig } from '../../data/siteConfig'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

export function Footer() {
  const primary = buildWhatsAppUrl(siteConfig.contacts.whatsappPrimary, siteConfig.whatsappMessages.general)
  const secondary = buildWhatsAppUrl(siteConfig.contacts.whatsappSecondary, siteConfig.whatsappMessages.general)
  return (
    <footer className="border-t border-white/10 bg-[#0a101a] text-slate-300">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-md bg-black ring-1 ring-white/10">
              <img src={siteConfig.logoPath} alt="SwiftRobotics logo" className="h-full w-full object-contain" width={40} height={40} loading="lazy" />
            </span>
            <span className="font-heading text-lg font-bold text-white">Swift<span className="text-brand-cyan">Robotics</span></span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">{siteConfig.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">Software, AI/ML, embedded systems, prototyping, and technical documentation - built for real-world use.</p>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold text-white">Navigation</p>
          <ul className="mt-4 space-y-3 text-sm">
            {[['Home','/'],['Projects','/projects'],['About','/about'],['Contact','/contact']].map(([label,to]) => (
              <li key={to}><NavLink to={to} className="transition-colors hover:text-white">{label}</NavLink></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a className="transition-colors hover:text-white" href={primary} target="_blank" rel="noopener noreferrer">WhatsApp/Phone: {siteConfig.contacts.whatsappPrimary}</a></li>
            <li><a className="transition-colors hover:text-white" href={secondary} target="_blank" rel="noopener noreferrer">WhatsApp/Phone: {siteConfig.contacts.whatsappSecondary}</a></li>
            {siteConfig.email && <li><a className="break-all transition-colors hover:text-white" href={`mailto:${siteConfig.email}`}>Email: {siteConfig.email}</a></li>}
          </ul>
          <p className="mt-5 text-xs leading-5 text-slate-500">For project enquiries, include your goal, timeline, and any relevant context.</p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built with care from concept to solution</p>
        </Container>
      </div>
    </footer>
  )
}

