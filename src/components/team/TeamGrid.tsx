import type { TeamMember } from '../../types'
import { Reveal } from '../common/Reveal'
import { TeamMemberCard } from './TeamMemberCard'
import { EmptyState } from '../common/EmptyState'

export function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return <EmptyState title="The Swift Robotics Team" description="From concept to solution, our team is dedicated to pushing the boundaries of what's possible." />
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

