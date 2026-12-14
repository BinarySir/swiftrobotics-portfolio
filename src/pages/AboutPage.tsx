import { Container } from '../components/common/Container'
import { PageHero } from '../components/common/PageHero'
import { SectionHeading } from '../components/common/SectionHeading'
import { TeamGrid } from '../components/team/TeamGrid'
import { Button } from '../components/common/Button'
import { getVisibleTeamMembers } from '../data/team'
import { getPublishedServices } from '../data/services'
import { primaryContact, siteConfig } from '../data/siteConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { Reveal } from '../components/common/Reveal'

const values = [
  { title: 'Practical over flashy', text: 'We care about solutions that work reliably in the conditions they are meant for.' },
  { title: 'Clarity in the work', text: 'Good engineering includes clear thinking, clear communication, and documentation that others can use.' },
  { title: 'Respect for the problem', text: 'Every project gets a proper understanding of context, constraints, and the people who will use it.' },
]

export function AboutPage() {
  const members = getVisibleTeamMembers()
  const services = getPublishedServices()
  const whatsappUrl = buildWhatsAppUrl(primaryContact.phone, siteConfig.whatsappMessages.general)

  return (
    <div>
      <PageHero
        eyebrow="About SwiftRobotics"
        title="A multidisciplinary team building useful technology."
        description="We bring software, AI/ML, embedded systems, prototyping, and technical documentation together to solve practical problems for students, businesses, and engineering teams."
        aside={
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">At a glance</p>
            <dl className="mt-5 space-y-4">
              <div className="border-t border-white/10 pt-4">
                <dt className="text-sm font-semibold text-white">Focus</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-300">Practical technology solutions across software, AI, hardware, and documentation.</dd>
              </div>
              <div className="border-t border-white/10 pt-4">
                <dt className="text-sm font-semibold text-white">Who we work with</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-300">Students, businesses, professionals, and teams with real technical needs.</dd>
              </div>
              <div className="border-t border-white/10 pt-4">
                <dt className="text-sm font-semibold text-white">How we work</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-300">Understand the problem, design sensibly, build carefully, and communicate clearly.</dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="bg-white">
        <Container className="grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our story"
              title="Built for the space where ideas become working systems."
              description="SwiftRobotics exists to turn concepts into practical technology. Some projects need code, some need hardware, some need data and documentation—many need all of it working together."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-5 text-base leading-7 text-brand-muted">
              <p>We work across software development, AI and machine learning, embedded systems, engineering prototyping, and technical documentation. That mix lets us handle projects that don't sit neatly in one box.</p>
              <p>Student projects are an important part of our work. We also support businesses and technical teams that need dependable implementation, clear thinking, and a team that can carry an idea through to a usable result.</p>
              <p>Wherever the work starts, the goal is the same: build something practical, understandable, and fit for its purpose.</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-brand-border bg-brand-lightAlt">
        <Container className="grid gap-10 py-16 lg:grid-cols-3 lg:py-20">
          <div className="lg:col-span-1">
            <p className="eyebrow text-brand-muted">How we work</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-brand-text">Principles that keep the work honest.</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 70}>
                <div className="border-t border-brand-cyan/25 pt-5">
                  <h3 className="font-heading text-lg font-bold text-brand-text">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-brand-muted">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-16 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Capabilities"
              title="What we bring to a project."
              description="Our services cover the full path from planning and design to implementation, integration, and documentation."
            />
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 70}>
                <div className="border-t border-brand-border pt-5">
                  <h3 className="font-heading text-lg font-bold text-brand-text">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-brand-border bg-brand-lightAlt">
        <Container className="py-16 lg:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-brand-muted">The team</p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold text-brand-text">People behind the work.</h2>
              <p className="mt-4 text-base leading-7 text-brand-muted">SwiftRobotics is a collaborative team with hands-on capability across software, AI, hardware, and technical documentation.</p>
            </div>
          </Reveal>
          {import.meta.env.DEV && members.some((m) => m.isDevelopmentPlaceholder) && (
            <p className="mt-8 border border-amber-200/80 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Development preview: placeholder team profiles are shown locally to demonstrate the layout. Replace with approved real profiles before publishing.
            </p>
          )}
          <div className="mt-8">
            <TeamGrid members={members} />
          </div>
        </Container>
      </section>

      <section className="section-dark relative overflow-hidden border-t border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(ellipse_at_top_right,rgba(53,185,199,0.14),transparent_65%)]" />
        <Container className="relative flex flex-col gap-6 py-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-cyanSoft">Next step</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-white">Want to work with us?</h2>
            <p className="mt-3 text-base leading-7 text-slate-300">Tell us what you're building. We'll help you figure out the right next step.</p>
          </div>
          <Button href={whatsappUrl} variant="primary">Message on WhatsApp</Button>
        </Container>
      </section>
    </div>
  )
}
