import {
  iconStudents,
  iconCities,
  iconInstitutes,
  iconExperience,
} from '../assets/index.js'
import './Stats.css'

const STATS = [
  { icon: iconStudents, value: '200+', label: 'Successful students' },
  { icon: iconCities, value: '5+', label: 'Cities' },
  { icon: iconInstitutes, value: '10+', label: 'Institutes in Japan' },
  { icon: iconExperience, value: '10+ Years', label: 'Experience' },
]

export default function Stats() {
  return (
    <section className="stats section--slate">
      <ul className="stats__grid container">
        {STATS.map((stat) => (
          <li className="stat" key={stat.label}>
            <span className="stat__icon">
              <img src={stat.icon} alt="" />
            </span>
            <p className="stat__value">{stat.value}</p>
            <p className="stat__label">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

