import {
  badgePlain,
  badgeVisa,
  badgeGuidance,
  badgeTeacher,
  iconLeaf,
  iconClassA,
  iconClassB,
} from '../assets/index.js'
import './WhyChooseUs.css'

const REASONS = [
  {
    title: 'Friendly environment',
    body: 'We keep the classroom relaxed so students feel comfortable and confident, which is what makes the studying stick.',
    badge: badgePlain,
    overlays: [iconLeaf],
  },
  {
    title: 'High visa success rate',
    body: 'Careful documentation, counselling and visa processing are why our success rate and student satisfaction stay high.',
    badge: badgeVisa,
    overlays: [],
  },
  {
    title: 'Proper guidance',
    body: 'Beyond the language classes we handle documentation, counselling and the paperwork students would otherwise face alone.',
    badge: badgeGuidance,
    overlays: [],
  },
  {
    title: 'Experienced teachers',
    body: 'Our teaching team brings more than 30 years of combined experience in Japanese language instruction.',
    badge: badgeTeacher,
    overlays: [],
  },
  {
    title: 'Practical classes',
    body: 'Lessons run theory and practice side by side, with tools and conversation drills in every session.',
    badge: badgePlain,
    overlays: [iconClassA, iconClassB],
  },
]

export default function WhyChooseUs() {
  return (
    <section className="why section" id="why">
      <div className="section__head container">
        <h2 className="section__title">Why choose us?</h2>
        <p className="section__subtitle">
          Quality Japanese classes, visa processing, documentation and counselling â€” proper
          guidance for students building a future abroad.
        </p>
      </div>

      <ul className="why__grid container">
        {REASONS.map((reason) => (
          <li className="why-card" key={reason.title}>
            <span className="why-card__badge">
              <img className="why-card__badge-shape" src={reason.badge} alt="" />
              {reason.overlays.map((overlay, index) => (
                <img className="why-card__badge-icon" src={overlay} alt="" key={index} />
              ))}
            </span>
            <h3 className="why-card__title">{reason.title}</h3>
            <p className="why-card__body">{reason.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

