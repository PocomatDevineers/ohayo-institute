import './Stats.css'

function IconStudentsColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#10B981"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="#10B981" fillOpacity="0.15" />
      <circle cx="9" cy="7" r="4" fill="#10B981" fillOpacity="0.25" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function IconCitiesColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0284C7"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21h18" />
      <path d="M6 18V4h6v14" fill="#0284C7" fillOpacity="0.18" />
      <path d="M18 18V9h-6" fill="#0284C7" fillOpacity="0.1" />
      <path d="M9 8h.01M9 12h.01M9 16h.01M15 12h.01M15 16h.01" strokeWidth="2.5" />
    </svg>
  )
}

function IconInstitutesColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#8B5CF6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" fill="#8B5CF6" fillOpacity="0.2" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

function IconExperienceColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F59E0B"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="7" fill="#F59E0B" fillOpacity="0.22" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" fill="#F59E0B" fillOpacity="0.12" />
    </svg>
  )
}

const STATS = [
  {
    icon: <IconStudentsColor />,
    value: '200+',
    label: 'Successful students',
    accent: '#10B981',
    bg: '#ecfdf5',
  },
  {
    icon: <IconCitiesColor />,
    value: '5+',
    label: 'Cities',
    accent: '#0284C7',
    bg: '#f0f9ff',
  },
  {
    icon: <IconInstitutesColor />,
    value: '10+',
    label: 'Institutes in Japan',
    accent: '#8B5CF6',
    bg: '#f5f3ff',
  },
  {
    icon: <IconExperienceColor />,
    value: '10+ Years',
    label: 'Experience',
    accent: '#F59E0B',
    bg: '#fffbeb',
  },
]

export default function Stats() {
  return (
    <section className="stats section--slate">
      <ul className="stats__grid container">
        {STATS.map((stat) => (
          <li
            className="stat"
            key={stat.label}
            style={{ '--stat-accent': stat.accent }}
          >
            <div
              className="stat__icon-box"
              style={{ backgroundColor: stat.bg, color: stat.accent }}
            >
              {stat.icon}
            </div>
            <p className="stat__value">{stat.value}</p>
            <p className="stat__label">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

