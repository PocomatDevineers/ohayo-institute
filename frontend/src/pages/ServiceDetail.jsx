
import { Link, useParams, Navigate } from 'react-router-dom'

import {
  services,
  getServiceBySlug,
  processSteps,
} from '../data/services.js'

import CallToAction from '../components/CallToAction.jsx'

import Heading from '../components/UI/Heading'
import Paragraph from '../components/UI/Paragraph'
import { Badge } from '../components/UI/Badge'
import { Card } from '../components/UI/Card'
import { Icon } from '../components/UI/Icon'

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
      <circle
        cx="12"
        cy="12"
        r="10"
        fill={color}
        fillOpacity="0.12"
      />
      <polyline points="8.5 12.5 11 15 16 9.5" />
    </svg>
  )
}

function ServiceIcon({ slug, size = 28 }) {
  const iconMap = {
    counseling: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),

    documentation: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),

    'visa-processing': (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="6" y1="3" x2="6" y2="5" />
        <line x1="18" y1="3" x2="18" y2="5" />
        <line x1="6" y1="19" x2="6" y2="21" />
        <line x1="18" y1="19" x2="18" y2="21" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </svg>
    ),

    'language-class': (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 8a2 2 0 0 1 2-2h1" />
        <path d="M5 16a2 2 0 0 0 2 2h1" />
        <path d="M19 8a2 2 0 0 1 2 2v1" />
        <path d="M19 16a2 2 0 0 0-2 2v-1" />
        <path d="M2 12h20" />
        <path d="M12 2v20" />
        <path d="m5 12 7 7 7-7" />
      </svg>
    ),
  }

  return iconMap[slug] || iconMap.counseling
}

function getServiceColors(service) {
  return {
    accent: service.accent,
    surface: service.badgeBg,
    border: `${service.accent}40`,
    badgeBg: service.badgeBg,
    badgeText: service.badgeText,
  }
}

export default function ServiceDetail() {
  const { slug } = useParams()

  // Get service directly from static data.
  const service = getServiceBySlug(slug)

  // Redirect if service slug does not exist.
  if (!service) {
    return <Navigate to="/services/counseling" replace />
  }

  const colors = getServiceColors(service)
  const accentColor = colors.accent

  // Display only other services in related services.
  const relatedServices = services.filter(
    (item) => item.slug !== service.slug
  )

  return (
    <div className="service-detail min-h-screen">

      {/* Service Hero */}
      <section className="relative flex min-h-[400px] items-center lg:min-h-[500px]">

        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-teal/80" />

        <div
          className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-5"
          aria-hidden="true"
        />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">

            {/* Breadcrumb */}
            <nav
              className="mb-8 flex items-center gap-2 text-sm text-white/70"
              aria-label="Breadcrumb"
            >
              <Link
                to="/"
                className="transition-colors hover:text-white"
              >
                Home
              </Link>

              <Icon name="chevronRight" size="sm" />

              <Link
                to="/services"
                className="transition-colors hover:text-white"
              >
                Services
              </Link>

              <Icon name="chevronRight" size="sm" />

              <span className="font-medium text-white">
                {service.name}
              </span>
            </nav>

            {/* Service Badge */}
            <Badge
              variant="amber"
              className="mb-4 inline-flex items-center gap-2"
              style={{
                backgroundColor: colors.surface,
                color: colors.badgeText,
                borderColor: colors.border,
              }}
            >
              <ServiceIcon slug={service.slug} size={18} />
              <span>{service.name}</span>
            </Badge>

            {/* Hero Heading */}
            <Heading
              as="h1"
              variant="white"
              size="4xl"
              className="mb-6 leading-tight"
            >
              Complete Japan Education
              <br />
              <span className="text-amber">Services</span> Under One Roof
            </Heading>

            <Paragraph
              variant="white-muted"
              size="lg"
              className="mb-8 max-w-2xl"
            >
              From your first counselling session to landing in Japan —
              Ohayo provides every service you need with expert guidance
              and a 98% visa success rate.
            </Paragraph>

            {/* Static Service Navigation */}
            <nav
              className="flex flex-wrap gap-2"
              aria-label="Choose a service"
            >
              {services.map((item) => {
                const isActive = item.slug === service.slug

                return (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-navy shadow-lg'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    <ServiceIcon slug={item.slug} size={16} />
                    <span>{item.name}</span>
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

          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Main Content */}
            <div className="service-body__copy">

              {/* Service Label */}
              <div
                className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                }}
              >
                <span style={{ color: accentColor }}>
                  <ServiceIcon slug={service.slug} size={20} />
                </span>

                <span className="font-semibold text-navy">
                  {service.name}
                </span>
              </div>

              {/* Headline */}
              <Heading
                as="h2"
                variant="default"
                size="3xl"
                className="mb-4"
              >
                {service.headline}
              </Heading>

              {/* Description */}
              <Paragraph
                variant="primary"
                size="lg"
                className="mb-8 leading-relaxed text-slate-700"
              >
                {service.description}
              </Paragraph>

              {/* Included Services */}
              <Heading
                as="h3"
                variant="default"
                size="xl"
                className="mb-6"
              >
                What's Included
              </Heading>

              <ul className="mb-10 space-y-4" role="list">
                {service.included.map((item, index) => (
                  <li
                    key={`${service.slug}-${index}`}
                    className="flex items-start gap-3"
                  >
                    <CheckCircleIcon color={accentColor} />

                    <Paragraph variant="primary" className="mt-0.5">
                      {item}
                    </Paragraph>
                  </li>
                ))}
              </ul>

              {/* Enquiry Link */}
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-semibold text-navy transition-colors hover:text-teal"
              >
                Enquire more about this service

                <Icon name="arrowRight" size="sm" />
              </Link>

            </div>

            {/* Side Image */}
            <div className="service-body__side">
              <Card
                variant="bordered"
                className="h-full overflow-hidden"
                style={{ borderColor: colors.border }}
              >
                <div className="relative aspect-[4/3]">

                  <img
                    src={service.heroImage}
                    alt={service.heroLabel}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.src = '/placeholder-service.jpg'
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6">

                    <Paragraph
                      variant="white"
                      size="lg"
                      className="mb-1 font-semibold"
                    >
                      {service.heroLabel}
                    </Paragraph>

                    <Paragraph
                      variant="white-muted"
                      className="text-sm"
                    >
                      {service.heroTagline}
                    </Paragraph>

                  </div>
                </div>
              </Card>
            </div>

          </div>

          {/* Process Steps */}
          <div className="mt-16">

            <div className="mb-12 text-center">
              <Badge variant="teal" className="mb-3">
                Our Process
              </Badge>

              <Heading
                as="h2"
                variant="default"
                size="3xl"
                className="mb-4"
              >
                Four Steps to Your Japan Journey
              </Heading>

              <Paragraph
                variant="muted"
                size="lg"
                className="mx-auto max-w-2xl"
              >
                A streamlined process designed for your success — from
                paperwork to pre-departure.
              </Paragraph>
            </div>

            <ol
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
              role="list"
            >
              {processSteps.map((step) => (
                <li key={step.number} className="relative">

                  <Card
                    variant="bordered"
                    className="h-full p-6 transition-colors hover:border-teal/50"
                    style={{ borderColor: colors.border }}
                  >
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold text-white"
                      style={{ backgroundColor: accentColor }}
                    >
                      {step.number}
                    </div>

                    <Heading
                      as="h3"
                      variant="default"
                      size="lg"
                      className="mb-2"
                    >
                      {step.title}
                    </Heading>

                    <Paragraph variant="muted" className="text-sm">
                      {step.body}
                    </Paragraph>
                  </Card>

                </li>
              ))}
            </ol>

          </div>

          {/* Related Services - Static Data */}
          <section className="mt-16">

            <div className="mb-10 text-center">
              <Badge variant="teal" className="mb-3">
                Explore More
              </Badge>

              <Heading
                as="h2"
                variant="default"
                size="3xl"
                className="mb-4"
              >
                Our Other Services
              </Heading>

              <Paragraph
                variant="muted"
                size="lg"
                className="mx-auto max-w-2xl"
              >
                Explore our complete range of services to support
                your journey to Japan.
              </Paragraph>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group block"
                >
                  <Card
                    variant="bordered"
                    className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    style={{ borderColor: `${item.accent}50` }}
                  >
                    <div
                      className="flex items-center gap-3 p-5"
                      style={{ background: item.cardHeader }}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
                        <ServiceIcon slug={item.slug} size={23} />
                      </div>

                      <h3 className="font-semibold text-white">
                        {item.name}
                      </h3>
                    </div>

                    <div className="p-5">
                      <p className="mb-5 text-sm leading-6 text-slate-600">
                        {item.shortBody}
                      </p>

                      <span
                        className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                        style={{ color: item.badgeText }}
                      >
                        Learn More
                        <Icon name="arrowRight" size="sm" />
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

          </section>

          {/* Call To Action */}
          <CallToAction className="mt-8" />

        </div>
      </section>
    </div>
  )
}
