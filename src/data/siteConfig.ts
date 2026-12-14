import type { Project, SiteConfig } from '../types'
import logo from '../assets/logo/swiftrobotics-logo.webp'

export const siteConfig: SiteConfig = {
  name: 'SwiftRobotics',
  tagline: 'Turning Ideas Into Practical Technology Solutions.',
  logoPath: logo,
  email: 'contactswiftrobotics@gmail.com',
  contacts: {
    numbers: [
      { id: 'primary', phone: '+2348152921626' },
      { id: 'secondary', phone: '+2347019789973' },
      { id: 'tertiary', phone: '+2349152729015' },
    ],
  },
  whatsappMessages: {
    general:
      "Hello SwiftRobotics, I would like to make an enquiry about your services.",
    projectEnquiry:
      "Hello SwiftRobotics, I would like to discuss a project with your team.",
  },
}

export const primaryContact = siteConfig.contacts.numbers[0]

export const projectTypeLabels: Record<Project['projectType'], string> = {
  team: 'Team project',
  collaborative: 'Collaborative project',
  assisted: 'Assisted project',
}

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const
