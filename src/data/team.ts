import type { TeamMember } from '../types'

export const isDevelopment = import.meta.env.DEV

export const teamMembers: TeamMember[] = (() => {
  if (!import.meta.env.DEV) return []
  const devPlaceholderMembers: TeamMember[] = [
  {
    id: 'ph-team-01',
    name: 'Team Member Name (Placeholder)',
    role: 'Software / Systems',
    specialization: ['Web applications', 'Backend systems', 'Integrations'],
    bio: 'Development placeholder. Replace with an approved team member bio, role, and real specialization details.',
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-team-02',
    name: 'Team Member Name (Placeholder)',
    role: 'AI / ML',
    specialization: ['Data preparation', 'Model training', 'Evaluation'],
    bio: 'Development placeholder. Replace with an approved team member bio and verified profile details.',
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-team-03',
    name: 'Team Member Name (Placeholder)',
    role: 'Embedded Systems / Hardware',
    specialization: ['Microcontrollers', 'Prototyping', 'IoT systems'],
    bio: 'Development placeholder. Replace with an approved team member bio and verified profile details.',
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-team-04',
    name: 'Team Member Name (Placeholder)',
    role: 'Research / Documentation',
    specialization: ['Technical writing', 'System analysis', 'Project documentation'],
    bio: 'Development placeholder. Replace with an approved team member bio and verified profile details.',
    published: true,
    isDevelopmentPlaceholder: true,
  },
]
  return devPlaceholderMembers
})()

export const getVisibleTeamMembers = (): TeamMember[] =>
  teamMembers.filter((m) => m.published && (isDevelopment || !m.isDevelopmentPlaceholder))
