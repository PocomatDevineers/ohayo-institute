import {
  serviceCounselingPhoto,
  serviceIconCheck,
  serviceIconVisaCheck,
  serviceIconLanguageCheck,
} from '../assets/index.js'

/**
 * One entry per service. Used by:
 *  - the "Our Services" cards on the homepage and service pages
 *  - the Services dropdown in the navbar
 *  - the /services/:slug detail page
 *
 * Note on "documentation": the Figma file only included a detail
 * frame for Counseling, Language Class and Visa Processing. The
 * Documentation copy below is written to match the same template
 * and the homepage's existing card copy, so the 4th nav item has
 * somewhere to go - it wasn't pulled from a dedicated Figma frame
 * the way the other three were.
 */
export const services = [
  {
    slug: 'counseling',
    name: 'Counseling',
    shortBody:
      'Personalized academic counselling to match your goals with the right Japanese institution.',
    accent: '#2da8d2',
    cardHeader: 'linear-gradient(135deg, #1c6582, #266a87)',
    badgeBg: '#e0f7fa',
    badgeText: '#2289ae',
    heroImage: serviceCounselingPhoto,
    heroLabel: 'Academic Counselling',
    heroTagline: 'Find the right path to Japan â€” personalized just for you.',
    headline: 'Find the right path to Japan â€” personalized just for you.',
    description:
      'Our expert counsellors work one-on-one with each student to understand their academic background, interests, financial situation, and career goals â€” then map out the most suitable Japanese school or university pathway.',
    included: [
      'Complete document checklist and guidance',
      'Bank statement and financial document review',
      'Letter of purpose (LOP) writing assistance',
      'Application form filling and proofreading',
      'Embassy submission and follow-up',
      'Rejection analysis and reapplication support',
      'Visa interview preparation and mock sessions',
      'Post-approval pre-departure briefing',
    ],
    checkIcon: serviceIconCheck,
    factOne: { label: 'First session', value: 'FREE' },
    factTwo: { label: 'Duration', value: '60â€“90 min per session' },
  },
  {
    slug: 'documentation',
    name: 'Documentation',
    shortBody:
      'Every form, translation and certificate prepared and checked before it reaches the embassy.',
    accent: '#fb7185',
    cardHeader: 'linear-gradient(135deg, #d4214a, #981b3f)',
    badgeBg: '#fde2e7',
    badgeText: '#c81e4a',
    heroImage: serviceCounselingPhoto,
    heroLabel: 'Documentation Support',
    heroTagline: 'Every document, checked and translated before it leaves our office.',
    headline: 'Paperwork handled properly, the first time.',
    description:
      'From transcripts and certificates to certified translations, our documentation team prepares and verifies every paper your chosen school or the embassy will ask for â€” so nothing comes back to you as a rejection.',
    included: [
      'Academic transcript and certificate compilation',
      'Certified Japanese translation of documents',
      'Financial and sponsorship document preparation',
      'Notarization and attestation support',
      'School-specific document checklist',
      'Formatting and proofreading of all submissions',
      'Document tracking until final submission',
      'Copies and digital backups for your records',
    ],
    checkIcon: serviceIconCheck,
    factOne: { label: 'Turnaround', value: '5â€“10 working days' },
    factTwo: { label: 'Includes', value: 'Certified translation' },
  },
  {
    slug: 'language-class',
    name: 'Language Class',
    shortBody: 'From zero to JLPT N1 â€” structured, proven, and fun.',
    accent: '#818cf8',
    cardHeader: 'linear-gradient(70deg, #473ebc 30%, #37338b 65%)',
    badgeBg: '#ede9fe',
    badgeText: '#5b52c9',
    heroImage: serviceCounselingPhoto,
    heroLabel: 'Japanese Language Classes',
    heroTagline: 'From zero to JLPT N1 â€” structured, proven, and fun.',
    headline: 'From zero to JLPT N1 â€” structured, proven, and fun.',
    description:
      'Our Japanese language program is meticulously structured around the JLPT framework. Whether you are a complete beginner or aiming for N1 mastery, our experienced instructors â€” including native Japanese teachers â€” guide you through every level with clarity and enthusiasm.',
    included: [
      'JLPT N5 through N1 â€” all levels covered',
      'Small batch sizes (max 15 students per class)',
      'Morning, afternoon, and evening batches',
      'Native Japanese instructors for advanced levels',
      'Recorded class sessions for review',
      'Speaking labs and conversation practice',
      'Regular mock tests and JLPT exam preparation',
      'Regular mock tests and JLPT exam preparation',
    ],
    checkIcon: serviceIconLanguageCheck,
    factOne: { label: 'Fee', value: 'NPR 8,000 â€“ 14,000/mo' },
    factTwo: { label: 'Duration', value: 'N5: 3 months â†’ N1: 8 months' },
  },
  {
    slug: 'visa-processing',
    name: 'Visa Processing',
    shortBody:
      'Application filing, interview practice and follow-up until your student visa is stamped.',
    accent: '#f59e0b',
    cardHeader: 'linear-gradient(135deg, #c46a10, #a25015)',
    badgeBg: '#fcf7c1',
    badgeText: '#a45f0a',
    heroImage: serviceCounselingPhoto,
    heroLabel: 'Visa Processing',
    heroTagline: '98% visa success rate â€” we leave nothing to chance.',
    headline: '98% visa success rate â€” we leave nothing to chance.',
    description:
      'Our visa processing team has handled hundreds of student visa applications to Japan with a 98% success rate. We manage the entire process â€” from document collection and review to embassy submission and tracking â€” so you can focus on preparing for your new life in Japan.',
    included: [
      'Complete document checklist and guidance',
      'Bank statement and financial document review',
      'Letter of purpose (LOP) writing assistance',
      'Application form filling and proofreading',
      'Embassy submission and follow-up',
      'Rejection analysis and reapplication support',
      'Visa interview preparation and mock sessions',
      'Post-approval pre-departure briefing',
    ],
    checkIcon: serviceIconVisaCheck,
    factOne: { label: 'Included in', value: 'Full package' },
    factTwo: { label: 'Duration', value: '4â€“8 weeks processing time' },
  },
]

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug)

/** The four-step process shown on every service detail page. */
export const processSteps = [
  {
    number: '01',
    title: 'Document Checklist',
    body: 'Receive a complete, school-specific document checklist from our team.',
  },
  {
    number: '02',
    title: 'Review & Verify',
    body: 'We review every document for errors before submission.',
  },
  {
    number: '03',
    title: 'Embassy Submission',
    body: 'We handle the full submission process with the Japanese embassy.',
  },
  {
    number: '04',
    title: 'Approval & Brief',
    body: 'Receive your visa and attend our pre-departure orientation.',
  },
]

