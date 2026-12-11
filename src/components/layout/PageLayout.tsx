import type { PropsWithChildren } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function PageLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-brand-light text-brand-text">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-cyan focus:px-4 focus:py-2 focus:text-brand-dark">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  )
}
