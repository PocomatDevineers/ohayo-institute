import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  iconCounseling,
  iconDocumentation,
  iconLanguageClass,
  iconVisa,
  arrowTeal,
  arrowRose,
  arrowIndigo,
  arrowAmber,
} from '../assets/index.js'
import { services as defaultServices } from '../data/services.js'
import { fetchServices } from '../api/servicesApi.js'
import './Services.css'

const ICONS = {
  counseling: iconCounseling,
  documentation: iconDocumentation,
  'language-class': iconLanguageClass,
  'visa-processing': iconVisa,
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
          const icon = ICONS[service.slug] || service.checkIcon || iconCounseling
          const arrow = ARROWS[service.slug] || arrowTeal
          return (
            <li className="service-card" key={service.slug}>
              <div
                className="service-card__header"
                style={{ backgroundImage: service.cardHeader }}
              >
                <span className="service-card__icon">
                  <img src={icon} alt="" />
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

