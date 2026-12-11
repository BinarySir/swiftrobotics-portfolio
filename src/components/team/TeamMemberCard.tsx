import type { TeamMember } from '../../types'
import { Github, Linkedin } from 'lucide-react'

export function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="group border border-brand-border bg-white p-6 shadow-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan/25 hover:shadow-lift">
      <div aria-hidden="true" className="mb-5 h-px w-8 bg-brand-cyan/40 transition-all duration-200 group-hover:w-12 group-hover:bg-brand-cyan" />
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 flex-none items-center justify-center overflow-hidden rounded-full bg-brand-dark text-sm font-bold text-white">
          {member.image ? (
            <img src={member.image} alt={member.name} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <span aria-hidden="true">{member.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}</span>
          )}
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold text-brand-text">{member.name}</h3>
          <p className="mt-1 text-sm text-brand-muted">{member.role}</p>
        </div>
      </div>
      {member.bio && <p className="mt-5 text-sm leading-6 text-brand-muted">{member.bio}</p>}
      {member.specialization.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {member.specialization.map((item) => (
            <li key={item} className="border border-brand-border bg-brand-light px-2.5 py-1 text-xs text-brand-muted">{item}</li>
          ))}
        </ul>
      )}
      {(member.linkedinUrl || member.githubUrl) && (
        <div className="mt-5 flex gap-3">
          {member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} className="text-brand-muted hover:text-brand-text"><Linkedin size={18} /></a>}
          {member.githubUrl && <a href={member.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on GitHub`} className="text-brand-muted hover:text-brand-text"><Github size={18} /></a>}
        </div>
      )}
    </article>
  )
}

