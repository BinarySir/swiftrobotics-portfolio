import { ArrowRight } from 'lucide-react'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { Button } from '../components/common/Button'
import { ProjectGrid } from '../components/projects/ProjectGrid'
import { ServiceCard } from '../components/services/ServiceCard'
import { HeroVisual } from '../components/common/HeroVisual'
import { Reveal } from '../components/common/Reveal'
import { getFeaturedProjects } from '../data/projects'
import { getPublishedServices } from '../data/services'
import { primaryContact, siteConfig } from '../data/siteConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const reasons = [
  { title: 'Multidisciplinary delivery', text: 'Software, AI/ML, embedded systems, prototyping, and documentation handled by one team that understands how the pieces connect.' },
  { title: 'Built around the real problem', text: 'We focus on what the system needs to do, the constraints around it, and the most practical path to a working solution.' },
  { title: 'Clear communication', text: 'From scope to handover, we keep the work understandable, documented, and grounded in the actual requirements.' },
]

export function HomePage() {
  const featured = getFeaturedProjects().slice(0, 3)
  const services = getPublishedServices()
  const whatsappUrl = buildWhatsAppUrl(primaryContact.phone, siteConfig.whatsappMessages.general)

  return (
    <div>
      <section className="section-dark relative overflow-hidden">
        <div aria-hidden="true" className="grid-overlay pointer-events-none absolute inset-0 opacity-30" />
        <div aria-hidden="true" className="pointer-events-none absolute left-[10%] top-16 h-64 w-64 rounded-full bg-brand-cyan/10 blur-3xl" />
        <Container className="relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <Reveal>
            <p className="eyebrow text-brand-cyanSoft">Multidisciplinary technology &amp; engineering</p>
            <h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Practical technology, built to work in the real world.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              SwiftRobotics designs and delivers software, AI/ML systems, embedded hardware, prototypes, and technical documentation. We work with students, businesses, and teams who need a clear path from idea to working solution.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/projects" variant="primary">View projects</Button>
              <Button href={whatsappUrl} variant="secondary">Start a conversation</Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />Software</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />AI / ML</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />Embedded &amp; IoT</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />Research</span>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:pl-4">
            <HeroVisual />
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-brand-border bg-white">
        <Container className="grid gap-12 py-16 lg:grid-cols-[0.38fr_0.62fr] lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Engineering services with a practical focus."
              description="From software systems to embedded devices and technical documentation, we take on work that needs careful thinking and solid implementation."
            />
            <div className="mt-8 hidden border-l border-brand-cyan/30 pl-5 lg:block">
              <p className="text-sm leading-6 text-brand-muted">Every engagement starts with the problem, the constraints, and the outcome that matters.</p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 60}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-light">
        <Container className="py-16 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-brand-border pb-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Selected work"
                title="Projects across software, AI, hardware, and research."
                description="A look at the kinds of problems we build for. Real project case studies are added as they are approved for publication."
              />
              <Button to="/projects" variant="ghost" className="self-start md:self-auto">
                All projects <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
          {import.meta.env.DEV && featured.some((p) => p.isDevelopmentPlaceholder) && (
            <p className="mt-6 border border-amber-200/80 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Development preview: sample project entries are shown locally to demonstrate the layout. They are excluded from production builds.
            </p>
          )}
          <div className="mt-10">
            <ProjectGrid projects={featured} />
          </div>
        </Container>
      </section>

      <section className="section-dark-alt relative overflow-hidden border-y border-white/10">
        <div aria-hidden="true" className="grid-overlay pointer-events-none absolute inset-0 opacity-20" />
        <Container className="relative grid gap-10 py-16 lg:grid-cols-[0.42fr_0.58fr] lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Why SwiftRobotics"
              tone="dark"
              title="A team built for end-to-end technical work."
              description="Good outcomes come from clear scope, sound engineering choices, and careful implementation."
            />
          </Reveal>
          <div className="grid gap-0">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 80}>
                <div className="grid gap-3 border-t border-white/10 py-7 sm:grid-cols-[64px_1fr]">
                  <span className="font-heading text-sm font-semibold text-brand-cyan">0{index + 1}</span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">{reason.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{reason.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-lightAlt">
        <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:py-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-brand-muted">For students and teams</p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-brand-text sm:text-4xl">Project support that teaches, not shortcuts.</h2>
              <p className="mt-4 text-base leading-7 text-brand-muted">
                Students are an important part of who we work with. We provide legitimate guidance, system design support, implementation assistance, debugging help, research support, and documentation—so you understand what you’re building and can defend it with confidence. We don’t offer dishonest academic submissions.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Button to="/contact" variant="dark" className="self-start">Discuss your project</Button>
          </Reveal>
        </Container>
      </section>

      <section className="section-dark relative overflow-hidden border-t border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(ellipse_at_top_right,rgba(53,185,199,0.14),transparent_65%)]" />
        <Container className="relative flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between lg:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-brand-cyanSoft">Ready when you are</p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl">Have an idea, project, or system to build?</h2>
              <p className="mt-4 text-base leading-7 text-slate-300">Send a message on WhatsApp with your goal, timeline, and any context you have. We’ll take it from there.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-wrap gap-3">
              <Button href={whatsappUrl} variant="primary">Chat on WhatsApp</Button>
              <Button to="/contact" variant="secondary">Contact page</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  )
}
