import { Container } from '../components/common/Container'
import { Button } from '../components/common/Button'

export function NotFoundPage() {
  return (
    <div className="relative overflow-hidden bg-brand-light">
      <div aria-hidden="true" className="grid-overlay opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />
      <Container className="relative py-20 lg:py-28">
        <p className="eyebrow text-brand-muted">404</p>
        <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-brand-text sm:text-5xl">This page doesn't exist.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-brand-muted">
          The link may be broken, or the page may have been moved. You can head back home or browse SwiftRobotics projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/" variant="primary">Go home</Button>
          <Button to="/projects" variant="secondary">View projects</Button>
        </div>
      </Container>
    </div>
  )
}
