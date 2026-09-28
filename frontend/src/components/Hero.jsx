import { Link } from 'react-router-dom'
import { heroPhoto, heroBackdrop } from '../assets/index.js'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__inner container">
        <div className="hero__copy">
          <h1 className="hero__title">
            Ohayo Educational
            <br />
            Institute
          </h1>
          <p className="hero__lead">
            The best Japanese institute in Pokhara. We turn your plan to study in Japan into a
            place, with language classes that lead to a visa.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--amber" to="/Contact">
              Book counselling
            </Link>
            <Link className="btn btn--outline" to="/Contact">
              Join classes
            </Link>
          </div>
        </div>

        <div className="hero__media">
          <img className="hero__photo" src={heroPhoto} alt="Mount Fuji rising behind a Japanese city at dusk" />
          <div className="hero__badge hero__badge--visa">
            <strong>98%</strong>
            <span>Visa success rate</span>
          </div>
          <div className="hero__badge hero__badge--students">
            <strong>500+</strong>
            <span>Students sent to Japan</span>
          </div>
        </div>
      </div>
    </section>
  )
}

