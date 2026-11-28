export interface CaseStudy {
  id: string
  alias?: string
  name: string
  type: string
  title: string
  summary: string
  problem: string
  approach: string
  contributions: string[]
  stack: string[]
  link?: { label: string; href: string }
}

export const cases: CaseStudy[] = [
  {
    id: 'lionscope',
    name: 'Lionscope',
    type: 'Open source · Developer tools',
    title: 'A clearer view of what an Android app is doing.',
    summary:
      'A browser-based profiler and Layout Inspector for Android developers and their coding agents.',
    problem:
      'When a screen feels slow or looks wrong, the symptom is visible but the cause often isn’t. Developers need layout details, logs, and performance signals they can inspect together.',
    approach:
      'Lionscope starts with device data collected through ADB. An optional SDK in debug builds adds screen-level detail. The browser interface and MCP tooling give developers two ways to inspect the same session.',
    contributions: [
      'Browser-based Android profiler and Layout Inspector',
      'ADB-only mode with optional debug SDK instrumentation',
      'MCP and CLI access to inspection data for coding workflows',
    ],
    stack: ['Android', 'Kotlin', 'TypeScript', 'ADB', 'MCP'],
    link: { label: 'Explore the source on GitHub', href: 'https://github.com/risyadul/Lionscope' },
  },
  {
    id: 'geopalm',
    alias: 'project-9',
    name: 'Geopalm Mobile',
    type: 'Field operations · Mobile',
    title: 'Field surveys that can keep going offline.',
    summary:
      'An Android and iOS field-survey app for plantation operations, built around local data and later sync.',
    problem:
      'Surveyors need to capture observations, photos, and location data even when they can’t rely on a connection.',
    approach:
      'The app persists work locally and queues it for upload. Shared Kotlin and Compose code handles common behavior, while platform adapters handle camera and location.',
    contributions: [
      'Offline-first architecture with local storage and an upload queue',
      'Camera, location, and geofencing integration',
      'Shared UI and design system across Android and iOS',
    ],
    stack: ['Kotlin Multiplatform', 'Compose Multiplatform', 'SQLDelight', 'Ktor'],
  },
  {
    id: 'lion-parcel',
    alias: 'project-3',
    name: 'Lion Parcel',
    type: 'Logistics · Android',
    title: 'From pickup to delivery, in one app.',
    summary:
      'Android apps for both sides of delivery: customers arranging shipments, and drivers moving parcels through the network.',
    problem:
      'Pickup, delivery, and payment are connected from a customer’s point of view. The app has to make the next step legible while those processes run in the background.',
    approach:
      'My work spans payment integration, account features, and reusable components built with the team’s design system.',
    contributions: [
      'Consumer: integrated Midtrans payments and built account features, including vouchers and membership.',
      'Trucking: built the Android app from scratch, with barcode scanning and batch package drops.',
    ],
    stack: ['Kotlin', 'Android Jetpack', 'RxJava', 'Dagger', 'Firebase'],
    link: {
      label: 'View the Consumer app on Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.lionparcel.services.consumer',
    },
  },
  {
    id: 'inspire',
    alias: 'project-1',
    name: 'Inspire (ESS App)',
    type: 'PalmCo · Android & iOS',
    title: 'Employee self-service, across platforms.',
    summary: 'A cross-platform employee self-service app supporting everyday work at PalmCo.',
    problem: 'Employees need to navigate different internal services in one mobile app.',
    approach:
      'Use shared Kotlin and Compose code across Android and iOS while integrating several internal services.',
    contributions: [
      'Built shared Android and iOS interfaces with Compose Multiplatform.',
      'Integrated employee services and built a monitoring form with specialized fields.',
    ],
    stack: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Ktor', 'SQLDelight'],
    link: {
      label: 'View Inspire on Google Play',
      href: 'https://play.google.com/store/apps/details?hl=id&id=com.palmco.inspire',
    },
  },
]
