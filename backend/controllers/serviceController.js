import Service from '../models/Service.js'
import { isDbConnected } from '../config/db.js'

// Official Ohayo Educational Institute Services
export const defaultServices = [
  {
    slug: 'counseling',
    name: 'Counseling',
    shortBody: 'Personalized academic counselling to match your goals with the right Japanese institution.',
    accent: '#2da8d2',
    cardHeader: 'linear-gradient(135deg, #1c6582, #266a87)',
    badgeBg: '#e0f7fa',
    badgeText: '#2289ae',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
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
      'Embassy submission and follow-up',
      'Rejection analysis and reapplication support',
      'Visa interview preparation and mock sessions',
      'Post-approval pre-departure briefing',
    ],
    checkIcon: 'https://api.iconify.design/heroicons:check-circle.svg?color=%232da8d2',
    factOne: { label: 'First session', value: 'FREE' },
    factTwo: { label: 'Duration', value: '60–90 min per session' },
    order: 1,
  },
  {
    slug: 'documentation',
    name: 'Documentation',
    shortBody: 'Every form, translation and certificate prepared and checked before it reaches the embassy.',
    accent: '#fb7185',
    cardHeader: 'linear-gradient(135deg, #d4214a, #981b3f)',
    badgeBg: '#fde2e7',
    badgeText: '#c81e4a',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    heroLabel: 'Documentation Support',
    heroTagline: 'Every document, checked and translated before it leaves our office.',
    headline: 'Paperwork handled properly, the first time.',
    description:
      'From transcripts and certificates to certified translations, our documentation team prepares and verifies every paper your chosen school or the embassy will ask for — so nothing comes back to you as a rejection.',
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
    checkIcon: 'https://api.iconify.design/heroicons:check-circle.svg?color=%23fb7185',
    factOne: { label: 'Turnaround', value: '5–10 working days' },
    factTwo: { label: 'Includes', value: 'Certified translation' },
    order: 2,
  },
  {
    slug: 'language-class',
    name: 'Language Class',
    shortBody: 'From zero to JLPT N1 — structured, proven, and fun.',
    accent: '#818cf8',
    cardHeader: 'linear-gradient(70deg, #473ebc 30%, #37338b 65%)',
    badgeBg: '#ede9fe',
    badgeText: '#5b52c9',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    heroLabel: 'Japanese Language Classes',
    heroTagline: 'From zero to JLPT N1 — structured, proven, and fun.',
    headline: 'From zero to JLPT N1 — structured, proven, and fun.',
    description:
      'Our Japanese language program is meticulously structured around the JLPT framework. Whether you are a complete beginner or aiming for N1 mastery, our experienced instructors — including native Japanese teachers — guide you through every level with clarity and enthusiasm.',
    included: [
      'JLPT N5 through N1 — all levels covered',
      'Small batch sizes (max 15 students per class)',
      'Morning, afternoon, and evening batches',
      'Native Japanese instructors for advanced levels',
      'Recorded class sessions for review',
      'Speaking labs and conversation practice',
    ],
    checkIcon: 'https://api.iconify.design/heroicons:check-circle.svg?color=%23818cf8',
    factOne: { label: 'JLPT pass rate', value: '94%' },
    factTwo: { label: 'Batch size', value: 'Max 15 students' },
    order: 3,
  },
  {
    slug: 'visa-processing',
    name: 'Visa Processing',
    shortBody: 'End-to-end guidance from Certificate of Eligibility to final embassy stamping.',
    accent: '#f59e0b',
    cardHeader: 'linear-gradient(135deg, #164e63, #155e75)',
    badgeBg: '#fef3c7',
    badgeText: '#b45309',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    heroLabel: 'Visa Processing Guidance',
    heroTagline: 'End-to-end visa application management with high success rates.',
    headline: 'End-to-end visa application management with high success rates.',
    description:
      'Applying for a Japanese student visa requires meticulous attention to detail. Our specialized visa desk handles everything from COE application to final visa interview training, ensuring your transition to Japan is smooth and completely stress-free.',
    included: [
      'COE application filing and monitoring',
      'Financial eligibility verification',
      'Immigration interview simulation',
      'Pre-departure orientation',
      'Post-arrival airport pickup coordination',
      'Accommodation assistance in Japan',
    ],
    checkIcon: 'https://api.iconify.design/heroicons:check-circle.svg?color=%23f59e0b',
    factOne: { label: 'COE Success Rate', value: '98%' },
    factTwo: { label: 'Processing time', value: '2–3 months' },
    order: 4,
  },
]

// @desc    Get all services
// @route   GET /api/services
// @access  Public
export const getServices = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const services = await Service.find().sort({ order: 1 })
      if (services && services.length > 0) {
        return res.json({ success: true, count: services.length, data: services })
      }
    }
    return res.json({ success: true, count: defaultServices.length, data: defaultServices })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single service by slug
// @route   GET /api/services/:slug
// @access  Public
export const getServiceBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params

    if (isDbConnected()) {
      const service = await Service.findOne({ slug })
      if (service) {
        return res.json({ success: true, data: service })
      }
    }

    const found = defaultServices.find((s) => s.slug === slug)
    if (!found) {
      return res.status(404).json({ success: false, message: `Service with slug '${slug}' not found` })
    }

    return res.json({ success: true, data: found })
  } catch (error) {
    next(error)
  }
}
