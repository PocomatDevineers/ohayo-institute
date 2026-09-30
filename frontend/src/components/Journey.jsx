import './Journey.css'

function IconBuildingColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0284c7"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="2" fill="#0284c7" fillOpacity="0.16" />
      <path
        d="M9 21v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4"
        fill="#0284c7"
        fillOpacity="0.32"
        stroke="#0284c7"
      />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" strokeWidth="2.2" />
      <path d="M12 3V1M10 1h4" />
    </svg>
  )
}

function IconLocationPinColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ef4444"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M21 10c0 6.5-9 12.5-9 12.5S3 16.5 3 10a9 9 0 1 1 18 0Z"
        fill="#ef4444"
        fillOpacity="0.16"
      />
      <circle cx="12" cy="10" r="3.2" fill="#ef4444" fillOpacity="0.35" stroke="#ef4444" />
    </svg>
  )
}

function IconGlobeColor() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#10b981"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" fill="#10b981" fillOpacity="0.16" />
      <path
        d="M12 2.5a14 14 0 0 1 4.5 9.5 14 14 0 0 1-4.5 9.5 14 14 0 0 1-4.5-9.5 14 14 0 0 1 4.5-9.5Z"
        fill="#10b981"
        fillOpacity="0.22"
      />
      <line x1="2.5" y1="12" x2="21.5" y2="12" />
    </svg>
  )
}

const MILESTONES = [
  {
    icon: <IconBuildingColor />,
    title: 'Established 2015 A.D.',
    body: '10+ years of trusted service',
    accent: '#0284c7',
    bg: '#f0f9ff',
    border: '#bae6fd',
  },
  {
    icon: <IconLocationPinColor />,
    title: 'Located at',
    body: 'Newroad, Pokhara-9, Kaski, Nepal',
    accent: '#ef4444',
    bg: '#fef2f2',
    border: '#fecaca',
  },
  {
    icon: <IconGlobeColor />,
    title: 'Affiliated institutes',
    body: '10+ institutes across Japan',
    accent: '#10b981',
    bg: '#ecfdf5',
    border: '#a7f3d0',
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
          <li
            className="journey-card"
            key={item.title}
            style={{
              '--card-accent': item.accent,
              '--card-bg': item.bg,
              '--card-border': item.border,
            }}
          >
            <div
              className="journey-card__icon-box"
              style={{ backgroundColor: item.bg, color: item.accent }}
            >
              {item.icon}
            </div>
            <h3 className="journey-card__title">{item.title}</h3>
            <p className="journey-card__body">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
