import type { Project } from '../types'
import { validateProjectCategories } from './categories'

export const isDevelopment = import.meta.env.DEV

// export const projects: Project[] = (() => {
//   if (!import.meta.env.DEV) return []
//   const devPlaceholderProjects: Project[] = [
//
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
    contribution: 'Team member: SwiftRobotics supported prototype implementation, integration, and troubleshooting. Replace with actual contribution.',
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
},

{
  id: 'ai-ml-05',
  slug: 'intelligent-pregnancy-monitoring-kit',
  title: 'Intelligent Pregnancy Monitoring Kit',
  category: 'ai-machine-learning',
  secondaryCategories: [
    'hardware-embedded-systems',
    'software-development',
  ],
  projectType: 'team',
  shortDescription: 'An IoT-based maternal monitoring kit combining a wearable ESP32 belt, a Flutter app, and a Gradient Boosting risk prediction model with Explainable AI (SHAP) for low-resource settings.',
  overview: 'A decision-support system for pregnant women in regions with limited antenatal care. The kit pairs a wearable ESP32 sensing belt (ECG, SpO2, temperature) and a Bluetooth scale with a Flutter mobile app. Ten machine learning algorithms were compared on 5,000 records; Gradient Boosting was selected and deployed via TensorFlow Lite to classify risk as Low, Medium, or High. TreeSHAP provides explainability for each prediction. GPT-4o-mini generates plain-language explanations, and YarnGPT handles multilingual speech and translation (English, Hausa, Yoruba, Igbo, Nigerian Pidgin). Designed as a bridge between clinic and home, not as a clinically validated diagnostic device.',
  problem: 'Antenatal care relies on occasional clinic visits, so changes between visits go unnoticed. Complications like pre-eclampsia and fetal distress develop quickly and are often caught late in low-resource settings, where checks are subjective (e.g., kick counts). About 75% of neonatal deaths occur in the first week, and many women leave care within 24 hours of delivery. Sub-Saharan Africa accounted for ~70% of global maternal deaths in 2023, with Nigeria at ~52.61 infant deaths per 1,000 live births (2025 projection). No affordable, continuous, objective monitor exists that bridges clinic and home and explains results in local languages.',
  solution: 'A wearable ESP32 belt and Bluetooth scale feed data to a Flutter app ("PatDoc") that runs a Gradient Boosting model (deployed as TensorFlow Lite) to classify maternal risk (Low, Medium, High). TreeSHAP explains which of the ten input features drove each prediction. GPT-4o-mini provides plain-language explanations and answers health questions (without assigning risk). YarnGPT delivers speech and translation in English, Hausa, Yoruba, Igbo, and Nigerian Pidgin. Firebase stores users and assessments; Hive handles local caching. The ESP32 never talks to the cloud directly—the app handles inference and storage.',
  objectives: [
    'Develop an IoT-based maternal vital-signs acquisition system using ESP32, ECG, PPG, temperature, and Bluetooth scale sensors',
    'Develop a health-complications predictive system from the acquired data, comparing ten algorithms',
    'Integrate an Explainable AI (XAI) module using TreeSHAP to visualise feature importance',
    'Develop a multilingual interface for patient and health practitioner communication using GPT-4o-mini and YarnGPT',
    'Test and evaluate the system for accuracy, response time, and efficiency, including hardware validation against clinical devices'
  ],
  technologies: [
    'Gradient Boosting (300 estimators, learning rate 0.05, max depth 7)',
    'TensorFlow Lite (in-app model deployment)',
    'TreeSHAP (explainability)',
    'GPT-4o-mini (plain-language explanations)',
    'YarnGPT (text-to-speech and translation)',
    'ESP32 (BLE peripheral, I²C, analogue, one-wire)',
    'AD8232 ECG sensor',
    'MAX30102 (PPG heart rate and SpO2)',
    'DS18B20 temperature sensor',
    'Bluetooth digital weighing scale',
    'Flutter (mobile app)',
    'Firebase Authentication and Cloud Firestore',
    'Hive (local storage)',
    'VS Code with PlatformIO',
    'Proteus (schematic design)'
  ],
  features: [
    'Multi-parameter sensing: ECG, heart rate, SpO2, temperature, weight, estimated BP, BMI',
    'Cuff-less blood pressure estimation via pulse arrival time (PAT) with per-subject calibration',
    'Risk classification: Low, Medium, High — 98.20% test accuracy, 98.18% weighted F1',
    'Explainable AI: TreeSHAP shows which features drove each prediction',
    'Multilingual support: English, Hausa, Yoruba, Igbo, Nigerian Pidgin',
    'Spoken and written explanations via GPT-4o-mini and YarnGPT',
    'Offline-capable inference via TensorFlow Lite in the Flutter app',
    'Cloud sync via Firebase; local caching via Hive',
    'Wearable belt form factor with zip-access sensor compartment',
    'Decision-support tool — not a clinically validated diagnostic device'
  ],
   gallery: [
      {
        src: '/images/projects/pregnancy2.jpeg',
        alt: 'Wearable ESP32 sensing belt for maternal monitoring',
        caption: 'Overview of the wearable sensing belt.',
        displayMode: 'contain',
        // position: 'center',
      },
      {
        src: '/images/projects/pregnancy4.jpeg',
        alt: 'Wearable ESP32 sensing belt for maternal monitoring',
        caption: 'Breadboarding/building phase of the wearable sensing belt.',
        displayMode: 'contain',
      },
      {
        src: '/images/projects/pregnancy3.jpeg',
        alt: 'Wearable ESP32 sensing belt for maternal monitoring',
        caption: 'Component testing for the wearable sensing belt.',
        displayMode: 'contain',
      },
      {
        src: '/images/projects/pregnancy1.jpeg',
        alt: 'Wearable ESP32 sensing belt for maternal monitoring',
        caption: 'Overview of the wearable sensing belt..',
        displayMode: 'contain',
      }
    ],
  contribution: 'Team member: designed the wearable belt hardware and sensor integration, developed the Flutter mobile app with BLE communication and Firebase/Hive storage, compared ten ML algorithms on 5,000 records and selected Gradient Boosting, deployed the model via TensorFlow Lite, integrated TreeSHAP for explainability, and built the multilingual AI assistant using GPT-4o-mini and YarnGPT.',
  featured: true,
  published: true,
},

{
  id: 'research-doc-06',
  slug: 'social-media-safety-communication-youth-nigeria',
  title: 'Social Media Safety Communication for Youth Online Protection in Nigeria',
  category: 'research-documentation',
  secondaryCategories: [],
  projectType: 'team',
  shortDescription: 'A mixed-methods study analysing how major social media platforms communicate safety to Nigerian youth, examining regulatory gaps, cultural contexts, and user perceptions.',
  overview: 'A comprehensive research project analysing social media safety communication for youth protection in Nigeria. The study extends a Western-centric baseline (Ma et al., CSCW 2026) to the Nigerian context, examining safety claims from Meta, WhatsApp, TikTok, YouTube, and Snapchat. It introduces a new "criminality risk" category grounded in Nigerian cybercrime literature and tests platform claims against local frameworks like the NDPR 2019. The research uses a mixed-methods sequential explanatory design, including qualitative coding of platform documents and a structured survey of 104 FUTMINNA youth to assess how safety messages are received and perceived.',
  problem: 'Existing platform safety research is Western-centred and focuses on what platforms say, not how users receive it. Nigeria is understudied in this domain, with little work examining whether platform safety claims fit Nigerian youth realities and regulation. Local frameworks like the NDPR 2019 are not tested against platform claims, and cybercrime-related harm (criminality risk) is poorly covered in current risk frameworks.',
  solution: 'A mixed-methods analysis that extends established safety communication baselines to the Nigerian context. Phase 1 collected platform safety documents; Phase 2 performed two-round qualitative coding using an Excel-based codebook; Phase 3 conducted a structured survey of 104 FUTMINNA youth. The study adds a justified sixth risk category (criminality risk), examines the receiver side (youth perception), and identifies regulatory and cultural misalignments between platform claims and Nigerian realities.',
  objectives: [
    'Extend the Ma et al. (CSCW 2026) baseline to the Nigerian context',
    'Add and justify a sixth risk category, criminality risk, grounded in Nigerian cybercrime literature',
    'Examine the receiver side: how FUTMINNA youth perceive platform safety communication',
    'Analyse platform safety claims from Meta, WhatsApp, TikTok, YouTube, and Snapchat',
    'Compare platform safety communication against Nigerian regulatory frameworks (NDPR 2019) and cultural contexts'
  ],
  technologies: [
    'Mixed-methods research design',
    'Qualitative coding (Excel-based codebook)',
    'Structured survey instrument',
    'Descriptive statistics analysis',
    'Literature review (Cohen & Felson routine activity theory, Nigerian cybercrime literature)',
    'Regulatory analysis (NDPR 2019, NITDA)'
  ],
  features: [
    'Analysis of 5 major platforms: Meta, WhatsApp, TikTok, YouTube, Snapchat',
    'Extended risk framework with new "criminality risk" category',
    'Mixed-methods sequential explanatory design',
    'Qualitative coding of platform safety documents',
    'Survey of 104 FUTMINNA youth (convenience/purposive sampling)',
    'Descriptive statistical analysis (counts and percentages)',
    'Regulatory gap analysis against NDPR 2019',
    'Cultural context alignment assessment',
    'Receiver-side perception analysis'
  ],
 gallery: [
      {
        src: '/images/projects/socialMediaSafety.png',
        alt: 'Social media safety communication research overview',
        caption: 'Overview of the research.',
        displayMode: 'contain',
        position: 'center',
      }
    ],
  contribution: 'Team member: designed the mixed-methods study, conducted literature review and theoretical framing, developed the survey instrument, performed qualitative coding of platform documents, analysed survey data, and wrote the complete research report.',
  featured: false,
  published: true,
  isDevelopmentPlaceholder: true,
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
