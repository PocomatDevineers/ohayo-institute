import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  arrowTeal,
  arrowRose,
  arrowIndigo,
  arrowAmber,
} from '../assets/index.js'
import { services as defaultServices } from '../data/services.js'
import { fetchServices } from '../api/servicesApi.js'
import './Services.css'

export function ServiceIcon({ slug, size = 34 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (slug) {
    case 'documentation':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    case 'language-class':
      return (
        <svg {...props}>
          <path d="m5 8 6 6" />
          <path d="m4 14 6-6 2-3" />
          <path d="M2 5h12" />
          <path d="M7 2h1" />
          <path d="m22 22-5-10-5 10" />
          <path d="M14 18h6" />
        </svg>
      )
    case 'visa-processing':
      return (
        <svg {...props}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M7 15h0M2 9.5h20" />
          <circle cx="8.5" cy="14" r="1.5" />
          <path d="M13 14h5" />
        </svg>
      )
    case 'counseling':
    default:
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
  }
}

const ARROWS = {
  counseling: arrowTeal,
  documentation: arrowRose,
  'language-class': arrowIndigo,
  'visa-processing': arrowAmber,
}

export default function Services() {
  const [servicesList, setServicesList] = useState(defaultServices)

  useEffect(() => {
    let mounted = true
    fetchServices().then((data) => {
      if (mounted && data && data.length > 0) {
        setServicesList(data)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <section className="services section section--slate" id="services">
      <div className="section__head container">
        <h2 className="section__title">Our services</h2>
        <p className="services__subtitle">
          Everything your Japan-bound education needs, from the first enquiry to landing in Japan.
        </p>
      </div>

      <ul className="services__grid container">
        {servicesList.map((service) => {
          const arrow = ARROWS[service.slug] || arrowTeal
          return (
            <li className="service-card" key={service.slug}>
              <div
                className="service-card__header"
                style={{ backgroundImage: service.cardHeader }}
              >
                <span className="service-card__icon">
                  <ServiceIcon slug={service.slug} size={34} />
                </span>
                <h3 className="service-card__title">{service.name}</h3>
              </div>

              <div className="service-card__body">
                <p>{service.shortBody}</p>
                <Link
                  className="service-card__link"
                  to={`/services/${service.slug}`}
                  style={{ color: service.accent }}
                >
                  Learn more
                  <img src={arrow} alt="" aria-hidden="true" />
                </Link>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
