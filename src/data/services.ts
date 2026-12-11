import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'software-development',
    title: 'Software Development',
    description:
      'Practical software built around real requirements, from user-facing applications to backend systems and integrations.',
    category: 'software-development',
    capabilities: [
      'Web applications',
      'Mobile applications',
      'Desktop applications',
      'Backend systems and APIs',
      'Software integrations',
    ],
    icon: 'Code2',
    published: true,
  },
  {
    id: 'ai-machine-learning',
    title: 'AI and Machine Learning',
    description:
      'End-to-end AI/ML support, from data preparation to model training, evaluation, deployment, and system integration.',
    category: 'ai-machine-learning',
    capabilities: [
      'Data collection and annotation',
      'Dataset preparation',
      'Model training and evaluation',
      'Model deployment',
      'AI/ML integration into hardware systems',
    ],
    icon: 'BrainCircuit',
    published: true,
  },
  {
    id: 'hardware-embedded-systems',
    title: 'Hardware and Embedded Systems',
    description:
      'Embedded and electronics solutions that connect hardware and software into working, testable systems.',
    category: 'hardware-embedded-systems',
    capabilities: [
      'Embedded system development',
      'Microcontroller-based projects',
      'Electronics and hardware prototyping',
      'IoT systems',
      'Hardware-software integration',
    ],
    icon: 'Cpu',
    published: true,
  },
  {
    id: 'engineering-prototyping',
    title: 'Engineering Projects and Prototyping',
    description:
      'From concept to working prototype, with hands-on development, integration, testing, and troubleshooting.',
    category: 'other-engineering',
    capabilities: [
      'Engineering project development',
      'Prototype design and implementation',
      'System integration',
      'Testing and troubleshooting',
    ],
    icon: 'Wrench',
    published: true,
  },
  {
    id: 'research-documentation',
    title: 'Research and Technical Documentation',
    description:
      'Structured research and clear technical documentation that supports sound engineering decisions and delivery.',
    category: 'research-documentation',
    capabilities: [
      'Technical research and project planning',
      'System analysis and design documentation',
      'Technical reports and writing',
      'Legitimate academic project guidance and documentation support',
    ],
    icon: 'FileText',
    published: true,
  },
]

export const getPublishedServices = () => services.filter((s) => s.published)
