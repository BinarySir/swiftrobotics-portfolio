import type { Project, ProjectCategory, SiteConfig } from '../types'
import logo from '../assets/logo/swiftrobotics-logo.webp'

export const siteConfig: SiteConfig = {
  name: 'SwiftRobotics',
  tagline: 'Turning Ideas Into Practical Technology Solutions.',
  logoPath: logo,
  email: 'contactswiftrobotics@gmail.com',
  contacts: {
    whatsappPrimary: '+2348152921626',
    
    whatsappSecondary: '+2347019789973',
  },
  whatsappMessages: {
    general:
      "Hello SwiftRobotics, I would like to make an enquiry about your services.",
    projectEnquiry:
      "Hello SwiftRobotics, I would like to discuss a project with your team.",
  },
}

export const categoryLabels: Record<ProjectCategory, string> = {
  'software-development': 'Software Development',
  'ai-machine-learning': 'AI and Machine Learning',
  'hardware-embedded-systems': 'Hardware and Embedded Systems',
  'research-documentation': 'Research and Technical Documentation',
  'other-engineering': 'Other Engineering Projects',
}

export const categoryDescriptions: Record<ProjectCategory, string> = {
  'software-development': 'Web, mobile, desktop, backend systems, and integrations.',
  'ai-machine-learning': 'Data pipelines, model development, deployment, and AI integration.',
  'hardware-embedded-systems': 'Embedded systems, electronics, IoT, and hardware-software integration.',
  'research-documentation': 'Technical research, analysis, reports, and structured documentation.',
  'other-engineering': 'Engineering projects, prototyping, testing, and system integration.',
}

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
