import type { Project } from '../types'
import { validateProjectCategories } from './categories'

export const isDevelopment = import.meta.env.DEV

// export const projects: Project[] = (() => {
//   if (!import.meta.env.DEV) return []
//   const devPlaceholderProjects: Project[] = [
//   {
//     id: 'ph-software-01',
//     slug: 'operations-management-platform',
//     title: 'Operations Management Platform (Sample)',
//     category: 'software-development',
//     projectType: 'team',
//     shortDescription: 'A web platform concept for managing records, workflows, and operational visibility in one place.',
//     overview: 'This development placeholder demonstrates a software project case study. It represents a web application built to centralize operational records, reduce manual tracking, and give teams a clearer view of day-to-day activity. Replace this record with an approved SwiftRobotics project.',
//     problem: 'Teams relying on spreadsheets and scattered messages often lose track of requests, status updates, and responsibilities.',
//     solution: 'A centralized web system with structured records, role-aware views, status tracking, and simple reporting.',
//     objectives: ['Centralize operational records', 'Improve status visibility', 'Reduce manual follow-up'],
//     technologies: ['React', 'TypeScript', 'Node.js', 'REST API', 'PostgreSQL'],
//     features: ['Dashboard overview', 'Record management', 'Status tracking', 'Search and filtering', 'Responsive interface'],
//     gallery: [
//       { src: img('software-desktop.svg'), alt: 'Desktop dashboard interface placeholder showing charts and activity panels', caption: 'Development placeholder — desktop web interface (replace with real screenshot).', displayMode: 'contain', aspectRatio: '16 / 10' },
//       { src: img('system-diagram.svg'), alt: 'System architecture diagram placeholder showing input, processing, storage and output blocks', caption: 'Development placeholder — system diagram (replace with real diagram).', displayMode: 'contain', aspectRatio: '16 / 11' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics handled system design, frontend implementation, backend integration, and testing. Replace with the actual team contribution.',
//     featured: true,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-ai-01',
//     slug: 'computer-vision-inspection-system',
//     title: 'Computer Vision Inspection System (Sample)',
//     category: 'ai-machine-learning',
//     projectType: 'collaborative',
//     shortDescription: 'An AI-assisted inspection workflow for detecting target objects in images and presenting reviewable results.',
//     overview: 'This placeholder shows how an AI/ML project can be presented. It covers dataset preparation, model training, evaluation, and deployment of a detection workflow for visual inspection tasks. Replace with an approved real project.',
//     problem: 'Manual visual inspection can be slow and inconsistent when large image sets need review.',
//     solution: 'A trained vision model with a simple review interface for flagged outputs and confidence scores.',
//     objectives: ['Prepare a usable labelled dataset', 'Train and evaluate a detection model', 'Present results clearly for human review'],
//     technologies: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'React'],
//     features: ['Image inference', 'Detection overlays', 'Confidence scoring', 'Result review view'],
//     gallery: [
//       { src: img('ai-detection.svg'), alt: 'AI detection output placeholder with labelled bounding boxes on a scene', caption: 'Development placeholder — model output visualization (replace with real output).', displayMode: 'contain', aspectRatio: '16 / 10' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics contributed to data preparation, model training workflow, and deployment integration. Replace with the actual contribution and collaborator context.',
//     featured: true,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-hardware-01',
//     slug: 'smart-access-control-prototype',
//     title: 'Smart Access Control Prototype (Sample)',
//     category: 'hardware-embedded-systems',
//     projectType: 'team',
//     shortDescription: 'An embedded prototype combining sensors, controller logic, and a simple interface for controlled access.',
//     overview: 'This placeholder demonstrates a hardware/embedded project entry. It represents a prototype that integrates input devices, control logic, and actuator/output behavior with practical testing. Replace with an approved real project.',
//     problem: 'Basic access points need a reliable, low-cost way to control entry and keep simple event logs.',
//     solution: 'A microcontroller-based prototype with authentication input, relay control, and event feedback.',
//     objectives: ['Build a working prototype', 'Integrate hardware and firmware', 'Test reliable access actions'],
//     technologies: ['ESP32', 'C/C++', 'Sensors', 'Relay Module', 'PCB Prototyping'],
//     features: ['Controller-based access logic', 'Sensor/input integration', 'Actuator control', 'Status feedback'],
//     gallery: [
//       { src: img('hardware-board.svg'), alt: 'Electronics board prototype placeholder on a work surface', caption: 'Development placeholder — hardware prototype photo (replace with real photo).', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//       { src: img('hardware-enclosure.svg'), alt: 'Device enclosure and assembly placeholder showing controller status and ports', caption: 'Development placeholder — enclosure/assembly view (replace with real photo).', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//       { src: img('sensor-module.svg'), alt: 'Electronic sensor module detail placeholder with connector array', caption: 'Development placeholder — sensor/component detail (replace with real photo).', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics handled circuit design, firmware development, assembly, and functional testing. Replace with actual contribution.',
//     featured: true,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-mobile-01',
//     slug: 'field-monitoring-mobile-app',
//     title: 'Field Monitoring Mobile App (Sample)',
//     category: 'software-development',
//     projectType: 'assisted',
//     shortDescription: 'A mobile application concept for viewing device status and recent activity while on the move.',
//     overview: 'This placeholder demonstrates a mobile software project and an assisted engagement. It shows how SwiftRobotics can present support provided for a student/team project while clearly stating the contribution boundary. Replace with an approved real project and confirm permission before publishing assisted work.',
//     problem: 'Users need quick access to key system status information without opening a full desktop dashboard.',
//     solution: 'A mobile interface focused on essential status, alerts, and recent events.',
//     objectives: ['Present critical information clearly', 'Support quick status checks', 'Keep the interface simple on small screens'],
//     technologies: ['Flutter', 'Dart', 'REST API'],
//     features: ['Status summary', 'Recent activity feed', 'Alert indicators', 'Mobile-first layout'],
//     gallery: [
//       { src: img('mobile-app.svg'), alt: 'Mobile application interface placeholder in portrait layout showing device status cards', caption: 'Development placeholder — device status screen (portrait). Replace with real screenshot.', displayMode: 'contain', aspectRatio: '9 / 16' },
//       { src: img('mobile-activity.svg'), alt: 'Mobile activity feed placeholder screen listing recent device events', caption: 'Development placeholder — activity screen (portrait). Replace with real screenshot.', displayMode: 'contain', aspectRatio: '9 / 16' },
//       { src: img('mobile-alerts.svg'), alt: 'Mobile alerts placeholder screen showing alert states and settings', caption: 'Development placeholder — alerts screen (portrait). Replace with real screenshot.', displayMode: 'contain', aspectRatio: '9 / 16' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics provided implementation guidance, UI structuring, debugging support, and documentation assistance. Replace with the exact approved contribution.',
//     featured: false,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-research-01',
//     slug: 'technical-design-and-documentation-package',
//     title: 'Technical Design & Documentation Package (Sample)',
//     category: 'research-documentation',
//     projectType: 'assisted',
//     shortDescription: 'A structured research and documentation package covering system analysis, design decisions, and reporting.',
//     overview: 'This placeholder represents research and technical documentation work. It demonstrates how SwiftRobotics can present planning, analysis, and documentation deliverables without exposing private client/student material. Replace with an approved real project.',
//     problem: 'Technical projects can fail or stall when requirements, design decisions, and implementation notes are poorly documented.',
//     solution: 'A clear documentation package with system analysis, architecture diagrams, and implementation guidance.',
//     objectives: ['Clarify system requirements', 'Document design decisions', 'Support implementation and reporting'],
//     technologies: ['Technical Writing', 'System Analysis', 'Diagramming', 'Research Methods'],
//     features: ['Requirements summary', 'Architecture documentation', 'Design rationale', 'Implementation/report support'],
//     gallery: [
//       { src: img('system-diagram.svg'), alt: 'Technical architecture diagram placeholder with labeled system blocks and arrows', caption: 'Development placeholder — technical diagram. Replace with approved diagram.', displayMode: 'contain', aspectRatio: '16 / 11' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics provided research structure, system analysis, technical writing, and documentation review support. Replace with actual contribution.',
//     featured: false,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-other-01',
//     slug: 'product-prototype-and-testing-rig',
//     title: 'Product Prototype & Testing Rig (Sample)',
//     category: 'other-engineering',
//     projectType: 'collaborative',
//     shortDescription: 'A prototype and test setup used to validate a concept, measure behavior, and refine the design.',
//     overview: 'This placeholder covers an engineering/prototyping engagement. It shows practical concept validation through prototype assembly, integration, and testing. Replace with an approved real project.',
//     problem: 'A concept needed practical validation before committing to a full build.',
//     solution: 'A functional prototype and simple test setup to observe performance and identify improvements.',
//     objectives: ['Validate the concept', 'Identify design issues early', 'Document test observations'],
//     technologies: ['Prototyping', 'Electronics', 'Measurement Tools', 'CAD'],
//     features: ['Prototype assembly', 'Functional testing', 'Iterative adjustments', 'Test observations'],
//     gallery: [
//       { src: img('hardware-board.svg'), alt: 'Prototype hardware placeholder representing an engineering test setup', caption: 'Development placeholder — prototype photo. Replace with real photo.', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics supported prototype implementation, integration, and troubleshooting. Replace with actual contribution.',
//     featured: false,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-ai-02',
//     slug: 'data-labeling-and-model-evaluation-workflow',
//     title: 'Data Labeling & Model Evaluation Workflow (Sample)',
//     category: 'ai-machine-learning',
//     projectType: 'team',
//     shortDescription: 'A structured workflow for dataset preparation, labeling quality checks, and model evaluation reporting.',
//     overview: 'This placeholder demonstrates an AI workflow project focused on the data and evaluation side rather than only model deployment. Replace with an approved real project.',
//     problem: 'Model performance suffered when training data was inconsistent and evaluation criteria were unclear.',
//     solution: 'A defined labeling workflow with quality checks and a repeatable evaluation process.',
//     objectives: ['Improve dataset consistency', 'Track labeling quality', 'Make evaluation repeatable'],
//     technologies: ['Python', 'Data Annotation', 'Pandas', 'Model Evaluation'],
//     features: ['Labeling guidelines', 'Quality checks', 'Evaluation reports', 'Dataset versioning approach'],
//     gallery: [
//       { src: img('project-generic.svg'), alt: 'Generic project visual placeholder representing a data workflow', caption: 'Development placeholder — replace with real workflow visual or report screenshot.', displayMode: 'contain', aspectRatio: '4 / 3' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics defined the workflow, supported dataset preparation, and documented evaluation results. Replace with actual contribution.',
//     featured: false,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
//   {
//     id: 'ph-hardware-02',
//     slug: 'iot-monitoring-and-alert-device',
//     title: 'IoT Monitoring & Alert Device (Sample)',
//     category: 'hardware-embedded-systems',
//     projectType: 'collaborative',
//     shortDescription: 'A connected device concept for monitoring conditions and surfacing status through a simple dashboard.',
//     overview: 'This placeholder demonstrates an IoT-style hardware/software integration project with monitoring and alerting. Replace with an approved real project.',
//     problem: 'Remote monitoring was needed to detect condition changes and respond quickly.',
//     solution: 'A sensor-equipped device with connectivity and a lightweight monitoring dashboard.',
//     objectives: ['Capture sensor data', 'Transmit status updates', 'Provide clear monitoring feedback'],
//     technologies: ['ESP32', 'IoT', 'Sensors', 'Web Dashboard', 'C/C++'],
//     features: ['Sensor readings', 'Connectivity', 'Status dashboard', 'Alert conditions'],
//     gallery: [
//       { src: img('iot-device.svg'), alt: 'IoT device and web dashboard placeholder', caption: 'Development placeholder — device/dashboard image. Replace with real project image.', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//       { src: img('software-desktop.svg'), alt: 'Monitoring dashboard interface placeholder', caption: 'Development placeholder — dashboard view. Replace with real screenshot.', displayMode: 'contain', aspectRatio: '16 / 10' },
//       { src: img('circuit-schematic.svg'), alt: 'Circuit schematic placeholder diagram for the monitoring device', caption: 'Development placeholder — circuit schematic. Replace with the approved diagram.', displayMode: 'contain', aspectRatio: '16 / 10' },
//       { src: img('testing-rig.svg'), alt: 'Prototype testing bench placeholder with live measurement display', caption: 'Development placeholder — test setup photo. Replace with real testing photo.', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//       { src: img('hardware-enclosure.svg'), alt: 'Device enclosure and assembly placeholder for the monitoring unit', caption: 'Development placeholder — enclosure/assembly view. Replace with real photo.', displayMode: 'cover', aspectRatio: '4 / 3', position: 'center' },
//     ],
//     contribution: 'Placeholder: SwiftRobotics contributed to device firmware, integration, and dashboard implementation. Replace with actual contribution.',
//     featured: false,
//     published: true,
//     isDevelopmentPlaceholder: true,
//   },
// ]
//   return devPlaceholderProjects
// })()

export const projects: Project[] = [
  {
    id: 'seed-planter-01',

    slug: 'smart-multi-seed-planting-controller',
    title: 'Smart Multi-Seed Planting Controller',
    category: 'hardware-embedded-systems',
    secondaryCategories: ['ai-machine-learning'],
    projectType: 'team',
    shortDescription: 'An intelligent, multi-crop precision planter controller that uses ANFIS to optimise seed spacing and count, deployed on a low-cost 8-bit microcontroller.',
    overview: 'A dual-output Adaptive Neuro-Fuzzy Inference System (ANFIS) controller designed for small and medium-scale farmers in Nigeria. The system autonomously adjusts inter-seed travel spacing and seed count based on crop type and soil characteristics, running on an Arduino Mega 2560 with zero real-time inference overhead through a pre-computed static lookup table.',
    problem: 'Conventional planters use fixed mechanical settings that cannot adapt to varying soil, slope, or crop conditions, causing uneven stands, seed skipping, and wasted resources. Advanced precision planters are too expensive and computationally demanding for resource-constrained farmers.',
    solution: 'An autonomous 4WD stop-and-go planter rover with two ANFIS models that adaptively determine optimal spacing and seed count. The trained models are compiled into static lookup tables for O(1) execution on the microcontroller, with closed-loop control using wheel encoders for distance feedback and IR sensors for seed-drop verification.',
    objectives: [
      'Design the mechanical, electrical and control hardware of an indexed stop-and-go planter rover with a 4WD chassis and servo-driven seed-metering plate',
      'Develop and train a dual-output ANFIS model that adapts travel distance and seed count based on crop and soil inputs',
      'Build a functional prototype with the trained ANFIS deployed as a pre-computed static lookup table',
      'Evaluate mechanical performance and AI decision accuracy under physical testing'
    ],
    technologies: [
      'ANFIS (first-order Sugeno, hybrid least-squares and backpropagation)',
      'MATLAB with Fuzzy Logic Toolbox',
      'Arduino Mega 2560 (ATmega2560)',
      '4WD chassis with L298N motor driver',
      'MG995 high-torque servo',
      'Photoelectric wheel encoder',
      'IR break-beam sensor',
      '18650 Li-ion battery pack with LM2596 buck converter'
    ],
    features: [
      'Multi-crop support (Groundnut, Maize, Wheat)',
      'Multi-soil adaptation (Sandy, Loamy, Clay)',
      'Dual-output adaptive spacing and seed count',
      'O(1) lookup table deployment for zero inference overhead',
      'Closed-loop distance control via wheel encoder',
      'IR-verified seed drop detection',
      'Fully autonomous onboard power (11.1V battery pack)',
      'Low-cost 8-bit microcontroller implementation'
    ],
    gallery: [
      {
        src: '/images/projects/planter1.jpeg',
        alt: 'Planter prototype',
        caption: 'Physical prototype of the planter.',
        displayMode: 'cover',
        position: 'center',
      },
      {
        src: '/images/projects/planter2.jpeg',
        alt: 'Planter circuit diagram',
        caption: 'Electronic circuit design.',
        displayMode: 'contain',
      },
      {
        src: '/images/projects/planter3.jpeg',
        alt: 'Planter system interface',
        caption: 'System monitoring interface.',
        displayMode: 'contain',
      },
    ],
    contribution: 'Placeholder: SwiftRobotics supported prototype implementation, integration, and troubleshooting. Replace with actual contribution.',
    featured: true,
    published: true,

  },

  {
    id: 'livestock-iot-01',
    slug: 'iot-smart-livestock-collar-estrus-health-monitoring',
    title: 'IoT-Enabled Smart Livestock Collar for Multi-Parameter Monitoring with ML-Based Estrus Detection and Health Prediction',
    category: 'hardware-embedded-systems',
    secondaryCategories: ['ai-machine-learning', 'software-development'],
    projectType: 'team',
    shortDescription: 'A low-cost smart collar that monitors cattle temperature, humidity and movement, with machine learning for health status and estrus detection — works fully offline.',
    overview: 'A complete IoT hardware/software/ML pipeline for continuous cattle monitoring. The system pairs an ESP32-based sensor collar with machine learning models that classify health status and estrus likelihood, streaming data over local WiFi to a Flask dashboard accessible from any browser. Designed for Nigerian rural farms where internet connectivity is unreliable and commercial monitoring systems are unaffordable.',
    problem: 'Cattle farmers in Nigeria cannot continuously monitor every animal. Estrus lasts only 6–18 hours, so missed windows cost an entire breeding cycle. Sick animals are detected late. Commercial monitoring systems are too expensive and require steady internet, which most rural farms lack.',
    solution: 'A low-cost smart collar measuring body temperature, ambient temperature, humidity, and movement. ML models convert readings into health status (Healthy, At Risk, Serious) and estrus likelihood (Low, Moderate, High). Data flows over local WiFi to a laptop running the models, with a browser-based dashboard for the farmer. Fully offline-capable with microSD logging during network drops.',
    objectives: [
      'Design and build a low-cost collar that continuously measures body temperature, ambient temperature, humidity and movement',
      'Develop machine learning models that classify health status and estrus likelihood from multi-parameter sensor readings',
      'Implement local WiFi data transmission and an offline microSD logging fallback for unreliable networks',
      'Build a browser-accessible dashboard that presents health and estrus status in real time',
      'Validate model accuracy on synthetic test data and verify system behaviour with a live field test'
    ],
    technologies: [
      'ESP32',
      'DS18B20 body temperature probe',
      'DHT22 temperature and humidity sensor',
      'MPU6050 accelerometer and gyroscope',
      'microSD module',
      'Rechargeable lithium battery with TP4056 charger and MT3608 boost converter',
      'C++ (PlatformIO) with deep-sleep power saving',
      'Python (scikit-learn, XGBoost, Random Forest, SMOTE)',
      'Flask server with SQLite database',
      'HTML, CSS, JavaScript dashboard'
    ],
    features: [
      'Continuous multi-parameter monitoring (body temp, ambient temp, humidity, movement)',
      'ML-based health classification: Healthy, At Risk, Serious (99.53% F1)',
      'ML-based estrus likelihood: Low, Moderate, High (97.88% F1)',
      'Local WiFi transmission — no internet required',
      'Offline microSD logging fallback when network drops',
      'Deep-sleep firmware for extended battery life',
      'Cross-device browser dashboard with light and dark mode',
      'Low-cost design suited to resource-constrained rural farms'
    ],
    gallery: [
      {
        src: '/images/projects/livestockCollar5.jpeg',
        alt: 'Livestock collar prototype',
        caption: 'Physical prototype of the livestock collar.',
        displayMode: 'cover',
        position: 'center',
      },
      {
        src: '/images/projects/livestockCollar4.jpeg',
        alt: 'Livestock collar prototype',
        caption: 'Physical prototype of the livestock collar.',
        displayMode: 'contain',
      },
      {
        src: '/images/projects/livestockCollar1.jpeg',
        alt: 'Livestock collar circuit diagram',
        caption: 'Prototype building process.',
        displayMode: 'contain',
      },
    ],
    contribution: 'Team member: SwiftRobotics contributed to the design and development of the livestock collar hardware, implementation of the ESP32 firmware, training and evaluation of the ML models, and development of the Flask backend and SQLite database.',
    featured: true,
    published: true,
  },

  {
  id: 'sw-mobile-04',
  slug: 'intelligent-water-quality-monitoring-application',
  title: 'Intelligent Water Quality Monitoring Application',
  category: 'software-development',

  projectType: 'team',
  shortDescription: 'A React Native mobile application for real-time water-quality monitoring, displaying live pH, TDS, turbidity and temperature readings with historical trends and system status indicators.',
  overview: 'A mobile application designed to give users clear, timely visibility of water conditions. Built with React Native and Expo, the app connects to Firebase to display live sensor metrics (pH, TDS, turbidity, temperature), retrieve historical readings with graphical trends, and show system status including AI-reported condition and pump state. The app packages and delivers data from an underlying water-quality monitoring system into an accessible, user-friendly interface for Android devices.',
  problem: 'Without a clear monitoring interface, users lack an accessible, timely view of water-quality measurements. Key parameters (pH, TDS, turbidity, temperature) are spread across separate values, making it hard to understand overall water condition. Static or periodic records delay awareness of changing conditions, and there is no easy way to review historical trends. Users also need clear operational feedback, including system status and AI-reported condition.',
  solution: 'A mobile dashboard built with React Native and Expo that consolidates live water-quality readings, historical trends, and system status into a single interface. Firebase Realtime Database supplies live metrics; the app subscribes to updates and refreshes the UI in real time. Historical readings are retrieved, ordered by timestamp, and displayed as a trend graph. System-reported AI status (normal, warning, critical) and pump state are shown alongside measurements. The app is built as an Android APK via Expo/EAS for installation on physical devices.',
  objectives: [
    'Develop a mobile interface using React Native and Expo for displaying water-quality information',
    'Integrate Firebase services: Firebase Authentication, Cloud Firestore, and Realtime Database',
    'Display live pH, TDS, turbidity and temperature readings in the dashboard',
    'Retrieve and present historical water readings in a history view with graphical trends',
    'Display system status information including reported AI status and pump state',
    'Package and verify the application for installation and operation on Android devices'
  ],
  technologies: [
    'React Native',
    'Expo (SDK 58.0.26)',
    'Expo Router',
    'TypeScript / TSX',
    'Firebase Authentication',
    'Cloud Firestore',
    'Firebase Realtime Database',
    'Expo / EAS build workflow',
    'Android APK'
  ],
  features: [
    'Live dashboard for pH, TDS, turbidity and temperature readings',
    'Real-time data updates via Firebase Realtime Database subscription',
    'Historical readings view with graphical trend charts',
    'System status indicators: AI status (normal, warning, critical) and pump state',
    'User authentication via Firebase Authentication',
    'Cloud data persistence with Cloud Firestore',
    'Android deployment via Expo/EAS build workflow',
    'Clean, consolidated interface for multi-parameter water-quality visibility'
  ],
   gallery: [
      {
        src: '/images/projects/water2.jpeg',
        alt: 'Water quality monitoring system',
        caption: 'Overview of the water quality monitoring system.',
        displayMode: 'contain',
        // position: 'center',
      },
      {
        src: '/images/projects/water4.jpeg',
        alt: 'Water quality monitoring history',
        caption: 'Historical water quality trends.',
        displayMode: 'contain',
      },
      {
        src: '/images/projects/water3.jpeg',
        alt: 'Water quality monitoring dashboard',
        caption: 'Live dashboard for pH, TDS, turbidity and temperature readings.',
        displayMode: 'contain',
      },
      {
        src: '/images/projects/water5.jpeg',
        alt: 'Water quality monitoring system health status',
        caption: 'Overview of system health status including AI-reported condition and pump state.',
        displayMode: 'contain',
      }
    ],
  contribution: 'Team member: contributed to the design and development of the React Native mobile application with Expo, integration of Firebase Authentication, Cloud Firestore and Realtime Database, implementation of live metric display and historical trend charts, addition of system status indicators for AI status and pump state, and packaging of the app as an Android APK for physical device testing.',
  featured: true,
  published: true,
}

]
export const getVisibleProjects = (): Project[] =>
  projects.filter((p) => p.published && (isDevelopment || !p.isDevelopmentPlaceholder))

export const getFeaturedProjects = (): Project[] =>
  getVisibleProjects().filter((p) => p.featured)

export const getProjectBySlug = (slug: string): Project | undefined =>
  getVisibleProjects().find((p) => p.slug === slug)

export const getRelatedProjects = (project: Project, limit = 3): Project[] =>
  getVisibleProjects().filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, limit)

if (import.meta.env.DEV) {
  const issues = validateProjectCategories(projects)
  if (issues.length > 0) {
    console.error(`[projects] Invalid category assignments:\n${issues.join('\n')}`)
  }
}
