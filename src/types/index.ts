export type ProjectCategory =
  | 'software-development'
  | 'ai-machine-learning'
  | 'hardware-embedded-systems'
  | 'research-documentation'
  | 'other-engineering'

export type ProjectType = 'team' | 'collaborative' | 'assisted'

export type ImageFit = 'contain' | 'cover'

export type ProjectImage = {
  src: string
  alt: string
  caption?: string
  displayMode: ImageFit
  aspectRatio?: string
  position?: string
}

export type Project = {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  secondaryCategories?: ProjectCategory[]
  projectType: ProjectType
  shortDescription: string
  overview: string
  problem?: string
  solution?: string
  objectives?: string[]
  technologies: string[]
  features: string[]
  gallery: ProjectImage[]
  demoUrl?: string
  githubUrl?: string
  documentationUrl?: string
  contribution: string
  featured: boolean
  published: boolean
  isDevelopmentPlaceholder?: boolean
}

export type Service = {
  id: string
  title: string
  description: string
  category: ProjectCategory
  capabilities: string[]
  icon: string
  published: boolean
}

export type TeamMember = {
  id: string
  name: string
  role: string
  specialization: string[]
  bio?: string
  image?: string
  linkedinUrl?: string
  githubUrl?: string
  published: boolean
  isDevelopmentPlaceholder?: boolean
}

export type ContactNumber = {
  id: string
  phone: string
}

export type SiteConfig = {
  name: string
  tagline: string
  logoPath: string
  contacts: {
    numbers: ContactNumber[]
  }
  whatsappMessages: {
    general: string
    projectEnquiry: string
  }
  email?: string
  socialLinks?: {
    linkedin?: string
    github?: string
    instagram?: string
    facebook?: string;
  }
}
