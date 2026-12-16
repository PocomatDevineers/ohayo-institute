
import {
  serviceCounselingPhoto,
  serviceDocumentationPhoto,
  serviceLanguagePhoto,
  serviceVisaPhoto,
  serviceIconCheck,
  serviceIconVisaCheck,
  serviceIconLanguageCheck,
} from '../assets/index.js'

/**
 * Static services data.
 * Used by Navbar, Services cards and ServiceDetail pages.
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
    heroTagline: 'Find the right path to Japan — personalized just for you.',
    headline: 'Find the right path to Japan — personalized just for you.',
    description:
      'Our expert counsellors work one-on-one with each student to understand their academic background, interests, financial situation, and career goals — then map out the most suitable Japanese school or university pathway.',
    included: [
      'Complete document checklist and guidance',
      'Bank statement and financial document review',
      'Letter of purpose (LOP) writing assistance',
      'Application form filling and proofreading',
      'Visa interview preparation and mock sessions',
      'Post-approval pre-departure briefing',
    ],
    checkIcon: serviceIconCheck,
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
    heroImage: serviceDocumentationPhoto,
    heroLabel: 'Documentation Support',
    heroTagline:
      'Every document, checked and translated before it leaves our office.',
    headline: 'Paperwork handled properly, the first time.',
    description:
      'From transcripts and certificates to certified translations, our documentation team prepares and verifies every paper your chosen school or the embassy will ask for — so nothing comes back to you as a rejection.',
    included: [
      'Academic transcript and certificate compilation',
      'Certified Japanese translation of documents',
      'Financial and sponsorship document preparation',
      'Notarization and attestation support',
      'School-specific document checklist',
      'Formatting and proof reading of all submissions',
      'Document tracking until final submission',
      'Copies and digital backups for your records',
    ],
    checkIcon: serviceIconCheck,
  },
  {
    slug: 'language-class',
    name: 'Language Class',
    shortBody: 'From zero to  N3 level Jananese language.',
    accent: '#818cf8',
    cardHeader: 'linear-gradient(70deg, #473ebc 30%, #37338b 65%)',
    badgeBg: '#ede9fe',
    badgeText: '#5b52c9',
    heroImage: serviceLanguagePhoto,
    heroLabel: 'Japanese Language Classes',
    heroTagline: 'From zero to  N3 level Jananese language.',
    headline: 'From zero to  N3 level Jananese language.',
    description:
      'Our Japanese language program is meticulously structured around the JLPT framework. Whether you are a complete beginner or aiming for N1 mastery, our experienced instructors — including native Japanese teachers — guide you through every level with clarity and enthusiasm.',
    included: [
      'Japanese language test from N5 - N3',
      'Small batch sizes (max 15 students per class)',
      'Morning, afternoon, and evening batches',
      'Recorded class sessions for review',
      'Speaking labs and conversation practice',
      'Regular mock tests and Japanese language exam preparation',
      'Study materials and kanji practice sheets included',
    ],
    checkIcon: serviceIconLanguageCheck,
  },

]

/**
 * Find a service using its URL slug.
 */
export const getServiceBySlug = (slug) =>
  services.find((service) => service.slug === slug)

/**
 * Four-step process shown on service detail pages.
 */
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
    body: 'Collect your visa and attend our pre-departure briefing.',
  },
]
