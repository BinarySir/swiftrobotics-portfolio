import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Container } from '../components/common/Container'
import { PageHero } from '../components/common/PageHero'
import { SectionHeading } from '../components/common/SectionHeading'
import { primaryContact, siteConfig } from '../data/siteConfig'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { Reveal } from '../components/common/Reveal'

const prompts = [
  'What you want to build or the problem you need solved.',
  'Your timeline or deadline, if you have one.',
  'Any relevant context: sketches, references, course/project requirements, or existing systems.',
]

export function ContactPage() {
  const primaryUrl = buildWhatsAppUrl(primaryContact.phone, siteConfig.whatsappMessages.general)
  const projectUrl = buildWhatsAppUrl(primaryContact.phone, siteConfig.whatsappMessages.projectEnquiry)

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about what you need to build."
        description="WhatsApp is the fastest way to reach SwiftRobotics. Send your goal and any context you have, and we’ll respond with the right next step."
        actions={
          <a href={primaryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-brand-cyanBright px-5 py-3 text-sm font-semibold text-[#062a30] transition-all duration-200 hover:bg-[#2be6f7]">
            <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
          </a>
        }
        aside={
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Good to include</p>
            <ul className="mt-5 space-y-4">
              {prompts.map((item) => (
                <li key={item} className="border-t border-white/10 pt-4 text-sm leading-6 text-slate-300">{item}</li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="bg-brand-light">
        <Container className="grid gap-10 py-16 lg:py-20 xl:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Contact options"
                title="Choose how to reach us."
                description="Chat with any of our official WhatsApp numbers. Email us if you prefer to share more detail."
              />
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {siteConfig.contacts.numbers.map((contact) => {
                  const whatsappUrl = buildWhatsAppUrl(contact.phone, siteConfig.whatsappMessages.general)
                  return (
                    <a key={contact.id} href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 border border-brand-border bg-white p-5 shadow-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan/30 hover:shadow-lift">
                      <span className="mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-md bg-brand-darkAlt text-brand-cyan ring-1 ring-white/5"><Phone size={18} aria-hidden="true" /></span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-brand-text">WhatsApp</p>
                        <p className="mt-1 break-all text-sm font-semibold text-brand-text">{contact.phone}</p>
                        <p className="mt-3 text-sm font-medium text-brand-text">Open chat <span aria-hidden="true" className="inline-block text-brand-cyan transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span></p>
                      </div>
                    </a>
                  )
                })}
                {siteConfig.email && (
                  <a href={`mailto:${siteConfig.email}`} className="group flex items-start gap-4 border border-brand-border bg-white p-5 shadow-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan/30 hover:shadow-lift">
                    <span className="mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-md bg-brand-darkAlt text-brand-cyan ring-1 ring-white/5"><Mail size={18} aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-text">Email</p>
                      <p className="mt-1 break-all text-sm font-semibold text-brand-text">{siteConfig.email}</p>
                      <p className="mt-3 text-sm font-medium text-brand-text">Send an email <span aria-hidden="true" className="inline-block text-brand-cyan transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span></p>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border border-brand-border bg-white p-6 shadow-panel sm:p-8">
              <div aria-hidden="true" className="mb-4 h-px w-10 bg-brand-cyan/60" />
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">Before you message</p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-brand-text">A clear message helps us help you faster.</h2>
              <div className="mt-6 space-y-5 text-sm leading-6 text-brand-muted">
                <p><span className="font-semibold text-brand-text">For a new project: </span>tell us what you’re trying to build, who it’s for, and what outcome you need.</p>
                <p><span className="font-semibold text-brand-text">For student project support: </span>share your project topic, current stage, and where you’re stuck. We provide legitimate guidance, design support, implementation assistance, debugging, research support, and documentation.</p>
                <p><span className="font-semibold text-brand-text">For businesses/teams: </span>include the problem, existing system (if any), and the timeline you’re working with.</p>
              </div>
              <div className="mt-8 border-t border-brand-border pt-6">
                <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-brand-dark px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-darkSoft">
                  <MessageCircle size={18} aria-hidden="true" /> Start a project enquiry
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="project-ownership-disclaimer" className="scroll-mt-24 border-t border-brand-border bg-white">
        <Container className="py-14 lg:py-16">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-brand-muted">Legal &amp; attribution</p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-brand-text">Project Ownership &amp; Attribution</h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-brand-muted">
                <p>The projects showcased on this website are presented for portfolio, demonstration, and informational purposes. Unless explicitly stated otherwise, SwiftRobotics does not claim ownership of the original ideas, intellectual property, or underlying projects featured here.</p>
                <p>Some of these projects were developed by individuals, students, clients, or collaborators with varying levels of assistance, guidance, design, development, implementation, or technical support from SwiftRobotics.</p>
                <p>Our inclusion of a project in this portfolio is intended to showcase our team's capabilities and the specific contributions we made, not to imply that we are the sole creators or owners of the entire project.</p>
                <p>Project ownership, authorship, and individual contributions remain with their respective rightful owners and contributors, subject to any applicable agreements.</p>
                <p>If you have any questions, concerns, or requests regarding a project featured on this website, including its ownership, attribution, or presentation, please contact us through any of the official phone or WhatsApp numbers provided on our Contact page.</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  )
}
