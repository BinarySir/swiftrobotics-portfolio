import type { TeamMember } from '../../types'
import { Reveal } from '../common/Reveal'
import { TeamMemberCard } from './TeamMemberCard'
import { EmptyState } from '../common/EmptyState'

export function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return <EmptyState title="Team profiles coming soon" description="Approved team member profiles will be published here once available." />
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {members.map((member, i) => (
        <Reveal key={member.id} delay={(i % 4) * 70}>
          <TeamMemberCard member={member} />
        </Reveal>
      ))}
    </div>
  )
}

