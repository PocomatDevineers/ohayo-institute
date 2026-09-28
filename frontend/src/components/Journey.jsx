import { iconBuilding, iconLocationPin, iconGlobe } from '../assets/index.js'
import './Journey.css'

const MILESTONES = [
  {
    icon: iconBuilding,
    title: 'Established 2015 A.D.',
    body: '10+ years of trusted service',
  },
  {
    icon: iconLocationPin,
    title: 'Located at',
    body: 'Newroad, Pokhara-9, Kaski, Nepal',
  },
  {
    icon: iconGlobe,
    title: 'Affiliated institutes',
    body: '10+ institutes across Japan',
  },
]

export default function Journey() {
  return (
    <section className="journey section section--cream" id="journey">
      <div className="section__head container">
        <h2 className="section__title">Our journey</h2>
        <p className="section__subtitle">
          Since 2015 A.D. we have guided students who want to study in Japan. You will find us at
          Newroad, Pokhara-9, Kaski, Nepal.
        </p>
      </div>

      <ul className="journey__grid container">
        {MILESTONES.map((item) => (
          <li className="journey-card" key={item.title}>
            <span className="journey-card__icon">
              <img src={item.icon} alt="" />
            </span>
            <h3 className="journey-card__title">{item.title}</h3>
            <p className="journey-card__body">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

