import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navItems, primaryContact, siteConfig } from '../../data/siteConfig'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import { Container } from '../common/Container'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const whatsappUrl = buildWhatsAppUrl(primaryContact.phone, siteConfig.whatsappMessages.general)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-dark shadow-[0_1px_0_rgba(255,255,255,0.04)]">
      <Container className="flex min-h-[72px] items-center justify-between gap-4 py-3">
        <NavLink to="/" className="group flex items-center gap-3" aria-label="SwiftRobotics home" onClick={() => setOpen(false)}>
          <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-md bg-black ring-1 ring-white/10 transition-shadow duration-200 group-hover:ring-brand-cyan/30">
            <img src={siteConfig.logoPath} alt="SwiftRobotics logo" className="h-full w-full object-contain" width={44} height={44} />
          </span>
          <span className="font-heading text-lg font-bold tracking-tight text-white">
            Swift<span className="text-brand-cyan">Robotics</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors duration-200 ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'}`
              }
              end={item.to === '/'}
            >
              {({ isActive }) => (
                <span className="relative py-1">
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-brand-cyan transition-all duration-200 ${isActive ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
                </span>
              )}
            </NavLink>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-[#2be6f7]/80 px-4 py-2.5 text-sm font-semibold text-[#062a30] transition-all duration-200 hover:bg-[#2be6f7]"
          >
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-200 transition-colors hover:bg-white/5 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#0f1722] md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-white/5 text-brand-cyanSoft' : 'text-slate-200 hover:bg-white/5 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-[#2be6f7]/80 px-4 py-3 text-sm font-semibold text-[#062a30] transition-all duration-200 hover:bg-[#2be6f7]"
              onClick={() => setOpen(false)}
            >
              Chat on WhatsApp
            </a>
          </Container>
        </div>
      )}
    </header>
  )
}
