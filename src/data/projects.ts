import type { Project } from '../types'

// Dev-only placeholder media lives under src/assets/dev-placeholders (not public) so it is not copied into production dist.
const img = (file: string) => `/src/assets/dev-placeholders/${file}`

export const isDevelopment = import.meta.env.DEV

export const projects: Project[] = (() => {
  if (!import.meta.env.DEV) return []
  const devPlaceholderProjects: Project[] = [
  {
    id: 'ph-software-01',
    slug: 'operations-management-platform',
    title: 'Operations Management Platform (Sample)',
    category: 'software-development',
    projectType: 'team',
    shortDescription: 'A web platform concept for managing records, workflows, and operational visibility in one place.',
    overview: 'This development placeholder demonstrates a software project case study. It represents a web application built to centralize operational records, reduce manual tracking, and give teams a clearer view of day-to-day activity. Replace this record with an approved SwiftRobotics project.',
    problem: 'Teams relying on spreadsheets and scattered messages often lose track of requests, status updates, and responsibilities.',
    solution: 'A centralized web system with structured records, role-aware views, status tracking, and simple reporting.',
    objectives: ['Centralize operational records', 'Improve status visibility', 'Reduce manual follow-up'],
    technologies: ['React', 'TypeScript', 'Node.js', 'REST API', 'PostgreSQL'],
    features: ['Dashboard overview', 'Record management', 'Status tracking', 'Search and filtering', 'Responsive interface'],
    gallery: [
      { src: img('software-desktop.svg'), alt: 'Desktop dashboard interface placeholder showing charts and activity panels', caption: 'Development placeholder — desktop web interface (replace with real screenshot).', displayMode: 'contain', aspectRatio: '16 / 10' },
      { src: img('system-diagram.svg'), alt: 'System architecture diagram placeholder showing input, processing, storage and output blocks', caption: 'Development placeholder — system diagram (replace with real diagram).', displayMode: 'contain', aspectRatio: '16 / 11' },
    ],
    contribution: 'Placeholder: SwiftRobotics handled system design, frontend implementation, backend integration, and testing. Replace with the actual team contribution.',
    featured: true,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-ai-01',
    slug: 'computer-vision-inspection-system',
    title: 'Computer Vision Inspection System (Sample)',
    category: 'ai-machine-learning',
    projectType: 'collaborative',
    shortDescription: 'An AI-assisted inspection workflow for detecting target objects in images and presenting reviewable results.',
    overview: 'This placeholder shows how an AI/ML project can be presented. It covers dataset preparation, model training, evaluation, and deployment of a detection workflow for visual inspection tasks. Replace with an approved real project.',
    problem: 'Manual visual inspection can be slow and inconsistent when large image sets need review.',
    solution: 'A trained vision model with a simple review interface for flagged outputs and confidence scores.',
    objectives: ['Prepare a usable labelled dataset', 'Train and evaluate a detection model', 'Present results clearly for human review'],
    technologies: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React'],
    features: ['Image inference', 'Detection overlays', 'Confidence scoring', 'Result review view'],
    gallery: [
      { src: img('ai-detection.svg'), alt: 'AI detection output placeholder with labelled bounding boxes on a scene', caption: 'Development placeholder — model output visualization (replace with real output).', displayMode: 'contain', aspectRatio: '16 / 10' },
    ],
    contribution: 'Placeholder: SwiftRobotics contributed to data preparation, model training workflow, and deployment integration. Replace with the actual contribution and collaborator context.',
    featured: true,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-hardware-01',
    slug: 'smart-access-control-prototype',
    title: 'Smart Access Control Prototype (Sample)',
    category: 'hardware-embedded-systems',
    projectType: 'team',
    shortDescription: 'An embedded prototype combining sensors, controller logic, and a simple interface for controlled access.',
    overview: 'This placeholder demonstrates a hardware/embedded project entry. It represents a prototype that integrates input devices, control logic, and actuator/output behavior with practical testing. Replace with an approved real project.',
    problem: 'Basic access points need a reliable, low-cost way to control entry and keep simple event logs.',
    solution: 'A microcontroller-based prototype with authentication input, relay control, and event feedback.',
    objectives: ['Build a working prototype', 'Integrate hardware and firmware', 'Test reliable access actions'],
    technologies: ['ESP32', 'C/C++', 'Sensors', 'Relay Module', 'PCB Prototyping'],
    features: ['Controller-based access logic', 'Sensor/input integration', 'Actuator control', 'Status feedback'],
    gallery: [
      { src: img('hardware-board.svg'), alt: 'Electronics board prototype placeholder on a work surface', caption: 'Development placeholder — hardware prototype photo (replace with real photo).', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
      { src: img('iot-device.svg'), alt: 'IoT device and dashboard placeholder showing device and monitoring screen', caption: 'Development placeholder — device and interface context (replace with real photo).', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
    ],
    contribution: 'Placeholder: SwiftRobotics handled circuit design, firmware development, assembly, and functional testing. Replace with actual contribution.',
    featured: true,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-mobile-01',
    slug: 'field-monitoring-mobile-app',
    title: 'Field Monitoring Mobile App (Sample)',
    category: 'software-development',
    projectType: 'assisted',
    shortDescription: 'A mobile application concept for viewing device status and recent activity while on the move.',
    overview: 'This placeholder demonstrates a mobile software project and an assisted engagement. It shows how SwiftRobotics can present support provided for a student/team project while clearly stating the contribution boundary. Replace with an approved real project and confirm permission before publishing assisted work.',
    problem: 'Users need quick access to key system status information without opening a full desktop dashboard.',
    solution: 'A mobile interface focused on essential status, alerts, and recent events.',
    objectives: ['Present critical information clearly', 'Support quick status checks', 'Keep the interface simple on small screens'],
    technologies: ['Flutter', 'Dart', 'REST API'],
    features: ['Status summary', 'Recent activity feed', 'Alert indicators', 'Mobile-first layout'],
    gallery: [
      { src: img('mobile-app.svg'), alt: 'Mobile application interface placeholder in portrait layout showing device status cards', caption: 'Development placeholder — mobile screenshot (portrait). Replace with real screenshot.', displayMode: 'contain', aspectRatio: '9 / 16' },
    ],
    contribution: 'Placeholder: SwiftRobotics provided implementation guidance, UI structuring, debugging support, and documentation assistance. Replace with the exact approved contribution.',
    featured: false,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-research-01',
    slug: 'technical-design-and-documentation-package',
    title: 'Technical Design & Documentation Package (Sample)',
    category: 'research-documentation',
    projectType: 'assisted',
    shortDescription: 'A structured research and documentation package covering system analysis, design decisions, and reporting.',
    overview: 'This placeholder represents research and technical documentation work. It demonstrates how SwiftRobotics can present planning, analysis, and documentation deliverables without exposing private client/student material. Replace with an approved real project.',
    problem: 'Technical projects can fail or stall when requirements, design decisions, and implementation notes are poorly documented.',
    solution: 'A clear documentation package with system analysis, architecture diagrams, and implementation guidance.',
    objectives: ['Clarify system requirements', 'Document design decisions', 'Support implementation and reporting'],
    technologies: ['Technical Writing', 'System Analysis', 'Diagramming', 'Research Methods'],
    features: ['Requirements summary', 'Architecture documentation', 'Design rationale', 'Implementation/report support'],
    gallery: [
      { src: img('system-diagram.svg'), alt: 'Technical architecture diagram placeholder with labeled system blocks and arrows', caption: 'Development placeholder — technical diagram. Replace with approved diagram.', displayMode: 'contain', aspectRatio: '16 / 11' },
    ],
    contribution: 'Placeholder: SwiftRobotics provided research structure, system analysis, technical writing, and documentation review support. Replace with actual contribution.',
    featured: false,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-other-01',
    slug: 'product-prototype-and-testing-rig',
    title: 'Product Prototype & Testing Rig (Sample)',
    category: 'other-engineering',
    projectType: 'collaborative',
    shortDescription: 'A prototype and test setup used to validate a concept, measure behavior, and refine the design.',
    overview: 'This placeholder covers an engineering/prototyping engagement. It shows practical concept validation through prototype assembly, integration, and testing. Replace with an approved real project.',
    problem: 'A concept needed practical validation before committing to a full build.',
    solution: 'A functional prototype and simple test setup to observe performance and identify improvements.',
    objectives: ['Validate the concept', 'Identify design issues early', 'Document test observations'],
    technologies: ['Prototyping', 'Electronics', 'Measurement Tools', 'CAD'],
    features: ['Prototype assembly', 'Functional testing', 'Iterative adjustments', 'Test observations'],
    gallery: [
      { src: img('hardware-board.svg'), alt: 'Prototype hardware placeholder representing an engineering test setup', caption: 'Development placeholder — prototype photo. Replace with real photo.', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
    ],
    contribution: 'Placeholder: SwiftRobotics supported prototype implementation, integration, and troubleshooting. Replace with actual contribution.',
    featured: false,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-ai-02',
    slug: 'data-labeling-and-model-evaluation-workflow',
    title: 'Data Labeling & Model Evaluation Workflow (Sample)',
    category: 'ai-machine-learning',
    projectType: 'team',
    shortDescription: 'A structured workflow for dataset preparation, labeling quality checks, and model evaluation reporting.',
    overview: 'This placeholder demonstrates an AI workflow project focused on the data and evaluation side rather than only model deployment. Replace with an approved real project.',
    problem: 'Model performance suffered when training data was inconsistent and evaluation criteria were unclear.',
    solution: 'A defined labeling workflow with quality checks and a repeatable evaluation process.',
    objectives: ['Improve dataset consistency', 'Track labeling quality', 'Make evaluation repeatable'],
    technologies: ['Python', 'Data Annotation', 'Pandas', 'Model Evaluation'],
    features: ['Labeling guidelines', 'Quality checks', 'Evaluation reports', 'Dataset versioning approach'],
    gallery: [
      { src: img('project-generic.svg'), alt: 'Generic project visual placeholder representing a data workflow', caption: 'Development placeholder — replace with real workflow visual or report screenshot.', displayMode: 'contain', aspectRatio: '4 / 3' },
    ],
    contribution: 'Placeholder: SwiftRobotics defined the workflow, supported dataset preparation, and documented evaluation results. Replace with actual contribution.',
    featured: false,
    published: true,
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'ph-hardware-02',
    slug: 'iot-monitoring-and-alert-device',
    title: 'IoT Monitoring & Alert Device (Sample)',
    category: 'hardware-embedded-systems',
    projectType: 'collaborative',
    shortDescription: 'A connected device concept for monitoring conditions and surfacing status through a simple dashboard.',
    overview: 'This placeholder demonstrates an IoT-style hardware/software integration project with monitoring and alerting. Replace with an approved real project.',
    problem: 'Remote monitoring was needed to detect condition changes and respond quickly.',
    solution: 'A sensor-equipped device with connectivity and a lightweight monitoring dashboard.',
    objectives: ['Capture sensor data', 'Transmit status updates', 'Provide clear monitoring feedback'],
    technologies: ['ESP32', 'IoT', 'Sensors', 'Web Dashboard', 'C/C++'],
    features: ['Sensor readings', 'Connectivity', 'Status dashboard', 'Alert conditions'],
    gallery: [
      { src: img('iot-device.svg'), alt: 'IoT device and web dashboard placeholder', caption: 'Development placeholder — device/dashboard image. Replace with real project image.', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
      { src: img('software-desktop.svg'), alt: 'Monitoring dashboard interface placeholder', caption: 'Development placeholder — dashboard view. Replace with real screenshot.', displayMode: 'contain', aspectRatio: '16 / 10' },
    ],
    contribution: 'Placeholder: SwiftRobotics contributed to device firmware, integration, and dashboard implementation. Replace with actual contribution.',
    featured: false,
    published: true,
    isDevelopmentPlaceholder: true,
  },
]
  return devPlaceholderProjects
})()

export const getVisibleProjects = (): Project[] =>
  projects.filter((p) => p.published && (isDevelopment || !p.isDevelopmentPlaceholder))

export const getFeaturedProjects = (): Project[] =>
  getVisibleProjects().filter((p) => p.featured)

export const getProjectBySlug = (slug: string): Project | undefined =>
  getVisibleProjects().find((p) => p.slug === slug)

export const getRelatedProjects = (project: Project, limit = 3): Project[] =>
  getVisibleProjects().filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, limit)
