import { Link, useParams, Navigate } from 'react-router-dom'
import { useService, useServices } from '../hooks/queries/useInstituteQueries'
import Services from '../components/Services.jsx'
import CallToAction from '../components/CallToAction.jsx'
import  Heading  from '../components/UI/Heading'
import  Paragraph  from '../components/UI/Paragraph'
import { Badge } from '../components/UI/Badge'
import { Card, CardContent } from '../components/UI/Card'
import { Icon } from '../components/UI/Icon'
import { Button } from '../components/UI/Button'

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Document Checklist',
    description: 'Receive a complete, school-specific document checklist from our team.',
  },
  {
    number: '02',
    title: 'Review &amp; Verify',
    description: 'We review every document for errors before submission.',
  },
  {
    number: '03',
    title: 'Embassy Submission',
    description: 'We handle the full submission process with the Japanese embassy.',
  },
  {
    number: '04',
    title: 'Approval &amp; Brief',
    description: 'Collect your visa and attend our pre-departure briefing.',
  },
]

function CheckCircleIcon({ color = '#2da8d2' }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" fill={color} fillOpacity="0.12" />
      <polyline points="8.5 12.5 11 15 16 9.5" />
    </svg>
  )
}

function ServiceIcon({ slug, size = 28 }) {
  const iconMap = {
    counseling: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    documentation: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    visa: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="6" y1="3" x2="6" y2="5" />
        <line x1="18" y1="3" x2="18" y2="5" />
        <line x1="6" y1="19" x2="6" y2="21" />
        <line x1="18" y1="19" x2="18" y2="21" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </svg>
    ),
    pre_departure: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v4" />
        <path d="m8 14 4 4 4-4" />
        <path d="M18 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5l5 5h5a2 2 0 0 1 2 2v2" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    language: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8a2 2 0 0 1 2-2h1" />
        <path d="M5 16a2 2 0 0 0 2 2h1" />
        <path d="M19 8a2 2 0 0 1 2 2v1" />
        <path d="M19 16a2 2 0 0 0-2 2v-1" />
        <path d="M2 12h20" />
        <path d="M12 2v20" />
        <path d="m5 12 7 7 7-7" />
      </svg>
    ),
    post_landing: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  }
  return iconMap[slug] || iconMap.counseling
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const { data: service, isLoading, isError } = useService(slug)
  const { data: servicesList = [] } = useServices()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-navy border-t-transparent" />
      </div>
    )
  }

  if (isError || !service) {
    return <Navigate to="/services/counseling" replace />
  }

  const getServiceColors = (serviceSlug) => {
    const colorMap = {
      counseling: { accent: '#0284c7', surface: '#f0f9ff', border: '#bae6fd', badgeBg: '#e0f2fe', badgeText: '#0284c7' },
      documentation: { accent: '#8b5cf6', surface: '#faf5ff', border: '#e9d5ff', badgeBg: '#f3e8ff', badgeText: '#7c3aed' },
      visa: { accent: '#ef4444', surface: '#fef2f2', border: '#fecaca', badgeBg: '#fee2e2', badgeText: '#dc2626' },
      pre_departure: { accent: '#f59e0b', surface: '#fffbeb', border: '#fde68a', badgeBg: '#fef3c7', badgeText: '#d97706' },
      language: { accent: '#22c55e', surface: '#f0fdf4', border: '#bbf7d0', badgeBg: '#dcfce7', badgeText: '#16a34a' },
      post_landing: { accent: '#ec4899', surface: '#fdf2f8', border: '#fbcfe8', badgeBg: '#fce7f3', badgeText: '#db2777' },
    }
    return colorMap[serviceSlug] || colorMap.counseling
  }

  const colors = getServiceColors(service.slug)
  const accentColor = service.accent || colors.accent

  return (
    <div className="service-detail min-h-screen">
      {/* Service Hero */}
      <section className="relative min-h-[400px] lg:min-h-[500px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-teal/80" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-5" aria-hidden="true" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <nav className="flex items-center gap-2 text-white/70 text-sm mb-8" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Icon name="chevronRight" size="sm" />
              <Link to="/services" className="hover:text-white transition-colors">Services</Link>
              <Icon name="chevronRight" size="sm" />
              <span className="text-white font-medium">{service.name}</span>
            </nav>

            <Badge
              variant="amber"
              className="mb-4 inline-flex items-center gap-2"
              style={{ backgroundColor: colors.surface, color: colors.badgeText, borderColor: colors.border }}
            >
              <ServiceIcon slug={service.slug} size={18} />
              <span>{service.name}</span>
            </Badge>

            <Heading as="h1" variant="white" size="4xl" className="mb-6 leading-tight">
              Complete Japan Education
              <br />
              <span className="text-amber">Services</span> Under One Roof
            </Heading>
            <Paragraph variant="white-muted" size="lg" className="mb-8 max-w-2xl">
              From your first counselling session to landing in Japan — Ohayo provides every service
              you need with expert guidance and a 98% visa success rate.
            </Paragraph>

            {/* Service Pills Navigation */}
            <nav className="flex flex-wrap gap-2" aria-label="Choose a service">
              {servicesList.map((s) => {
                const isActive = s.slug === service.slug
                const pillColors = getServiceColors(s.slug)
                return (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-navy shadow-lg'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    <ServiceIcon slug={s.slug} size={16} />
                    <span>{s.name}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </section>

      {/* Service Body */}
      <section className="section bg-white" id="service-body">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Main Content */}
            <div className="service-body__copy">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
                <ServiceIcon slug={service.slug} size={20} style={{ color: accentColor }} />
                <span className="font-semibold text-navy">{service.name}</span>
              </div>

              <Heading as="h2" variant="default" size="3xl" className="mb-4">
                {service.headline || service.title}
              </Heading>
              <Paragraph variant="primary" size="lg" className="mb-8 text-slate-700 leading-relaxed">
                {service.description || service.body}
              </Paragraph>

              <Heading as="h3" variant="default" size="xl" className="mb-6">
                What&apos;s Included
              </Heading>
              <ul className="space-y-4 mb-10" role="list">
                {service.included?.map((item, i) => (
                  <li key={`${item}-${i}`} className="flex items-start gap-3">
                    <CheckCircleIcon color={accentColor} />
                    <Paragraph variant="primary" className="mt-0.5">{item}</Paragraph>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-navy font-semibold hover:text-teal transition-colors"
              >
                Enquire more about this service
                <Icon name="arrowRight" size="sm" />
              </Link>
            </div>

            {/* Side Image */}
            <div className="service-body__side">
              <Card variant="bordered" className="overflow-hidden h-full" style={{ borderColor: colors.border }}>
                <div className="relative aspect-[4/3]">
                  <img
                    src={service.heroImage || '/placeholder-service.jpg'}
                    alt={service.heroLabel || service.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder-service.jpg'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Paragraph variant="white" size="lg" className="font-semibold mb-1">
                      {service.heroLabel || service.name}
                    </Paragraph>
                    <Paragraph variant="white-muted" className="text-sm">
                      {service.heroTagline || 'Expert guidance every step of the way'}
                    </Paragraph>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Process Steps */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <Badge variant="teal" className="mb-3">Our Process</Badge>
              <Heading as="h2" variant="default" size="3xl" className="mb-4">
                Four Steps to Your Japan Journey
              </Heading>
              <Paragraph variant="muted" size="lg" className="max-w-2xl mx-auto">
                A streamlined process designed for your success — from paperwork to pre-departure.
              </Paragraph>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="relative">
                  <Card variant="bordered" className="p-6 h-full hover:border-teal/50 transition-colors" style={{ borderColor: colors.border }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white font-bold text-xl" style={{ backgroundColor: accentColor }}>
                      {step.number}
                    </div>
                    <Heading as="h3" variant="default" size="lg" className="mb-2">
                      {step.title}
                    </Heading>
                    <Paragraph variant="muted" className="text-sm">
                      {step.description}
                    </Paragraph>
                  </Card>
                </li>
              ))}
            </ol>
          </div>

          {/* Related Services */}
          <Services className="mt-16" />
          <CallToAction className="mt-8" />
        </div>
      </section>
    </div>
  )
}