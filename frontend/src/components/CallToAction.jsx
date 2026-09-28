import { Link } from 'react-router-dom'
import { iconPhoneOutline } from '../assets/index.js'
import './CallToAction.css'

export default function CallToAction() {
  return (
    <section className="cta" id="contact">
      <div className="cta__inner container">
        <h2 className="cta__title">Ready to begin your journey to Japan?</h2>
        <p className="cta__lead">
          Join 500+ students who changed their lives with Ohayo. Your first counselling session is
          free.
        </p>

        <div className="cta__actions">
          <Link className="btn btn--primary" to="/services/counseling">
            Book counselling
          </Link>
          <a className="btn btn--outline cta__call" href="tel:+9779846037291">
            <img src={iconPhoneOutline} alt="" aria-hidden="true" />
            Call us now
          </a>
        </div>
      </div>
    </section>
  )
}

