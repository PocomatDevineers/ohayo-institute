import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { getServiceBySlug, services, processSteps } from '../data/services.js'
import { fetchServiceBySlug } from '../api/servicesApi.js'
import { serviceHeroBackdrop } from '../assets/index.js'
import Services from '../components/Services.jsx'
import CallToAction from '../components/CallToAction.jsx'
import './ServiceDetail.css'

export default function ServiceDetail() {
  const { slug } = useParams()
  const [service, setService] = useState(() => getServiceBySlug(slug))

  useEffect(() => {
    let mounted = true
    const local = getServiceBySlug(slug)
    if (local) setService(local)

    fetchServiceBySlug(slug).then((data) => {
      if (mounted && data) {
        setService(data)
      }
    })
    return () => {
      mounted = false
    }
  }, [slug])

  if (!service) {
    return <Navigate to="/services/counseling" replace />
  }

  return (
    <div className="service-detail">
      <section className="service-hero">
        <img className="service-hero__backdrop" src={serviceHeroBackdrop} alt="" aria-hidden="true" />

        <div className="container service-hero__inner">
          <span className="service-hero__eyebrow">We Offer</span>
          <h1 className="service-hero__title">
            Complete Japan Education
            <br />
            <span className="service-hero__title-accent">Services</span> Under One Roof
          </h1>
          <p className="service-hero__lead">
            From your first counselling session to landing in Japan â€” Ohayo provides every service
            you need with expert guidance and a 98% visa success rate.
          </p>

          <nav className="service-hero__pills" aria-label="Choose a service">
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className={`service-hero__pill ${s.slug === service.slug ? 'is-active' : ''}`}
              >
                {s.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="service-body section section--slate">
        <div className="container service-body__grid">
          <div className="service-body__copy">
            <span className="service-body__badge" style={{ background: service.badgeBg, color: service.badgeText }}>
              {service.name}
            </span>
            <h2>{service.headline}</h2>
            <p className="service-body__description">{service.description}</p>

            <h3 className="service-body__included-title">What's Included</h3>
            <ul className="service-body__included">
              {service.included?.map((item, i) => (
                <li key={`${item}-${i}`}>
                  <img src={service.checkIcon} alt="" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link className="service-body__enquire" to="/contact">
              Enquire more about this service
              <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true">
                <path d="M1 5h9.5M6.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="service-body__side">
            <div className="service-body__photo">
              <img src={service.heroImage} alt="" />
              <div className="service-body__photo-overlay">
                <p className="service-body__photo-title">{service.heroLabel}</p>
                <p className="service-body__photo-tagline">{service.heroTagline}</p>
              </div>
            </div>

            <div className="service-body__facts">
              <div className="service-body__fact">
                <p className="service-body__fact-label">{service.factOne?.label}</p>
                <p className="service-body__fact-value">{service.factOne?.value}</p>
              </div>
              <div className="service-body__fact">
                <p className="service-body__fact-label">{service.factTwo?.label}</p>
                <p className="service-body__fact-value">{service.factTwo?.value}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <ol className="service-process">
            {processSteps.map((step) => (
              <li className="service-process__step" key={step.number}>
                <span className="service-process__number" style={{ background: service.accent }}>
                  {step.number}
                </span>
                <p className="service-process__title">{step.title}</p>
                <p className="service-process__body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Services />
      <CallToAction />
    </div>
  )
}

