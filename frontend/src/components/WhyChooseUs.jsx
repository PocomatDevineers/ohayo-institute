import './WhyChooseUs.css'

function LeafCircleIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 15.5C8.5 11 11.5 8 16 7.5c.5 4.5-2.5 7.5-7 8Z" />
      <path d="M8 15.5l4-4" />
    </svg>
  )
}

function TrendingUpIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function UserCounselIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function TeacherPresentationIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="20" height="13" rx="2" />
      <path d="m8 21 4-5 4 5" />
      <path d="M12 16v5" />
    </svg>
  )
}

function BookOpenIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

const REASONS = [
  {
    tag: 'GROWTH & CARE',
    title: 'Friendly Environment',
    body: 'Supportive learning atmosphere with dedicated staff providing comfortable surroundings for every student.',
    matches: 'Matches: N5 Beginner Course',
    accent: '#22c55e',
    iconBg: '#ecfdf5',
    iconColor: '#16a34a',
    icon: <LeafCircleIcon />,
  },
  {
    tag: 'VERIFIED RESULTS',
    title: 'High Visa Success Rate',
    body: 'Outstanding visa documentation track record with thorough legal review and embassy preparation.',
    matches: 'Matches: CTA Banner & N1',
    accent: '#f59e0b',
    iconBg: '#fffbeb',
    iconColor: '#d97706',
    icon: <TrendingUpIcon />,
  },
  {
    tag: 'EXPERT COUNSEL',
    title: 'Proper Guidance',
    body: 'Personalized 1-on-1 career consultation mapping university paths, regions, and scholarship options in Japan.',
    matches: 'Matches: Primary Brand Teal',
    accent: '#0a2e3d',
    iconBg: '#e6f2f7',
    iconColor: '#0a2e3d',
    icon: <UserCounselIcon />,
  },
  {
    tag: 'CERTIFIED FACULTY',
    title: 'Experienced Teacher',
    body: 'Certified JLPT/NAT specialists and native Japanese speakers delivering communicative language training.',
    matches: 'Matches: Language Class & N2',
    accent: '#6366f1',
    iconBg: '#f5f3ff',
    iconColor: '#6366f1',
    icon: <TeacherPresentationIcon />,
  },
  {
    tag: 'ACTIVE DRILLS',
    title: 'Practical Classes',
    body: 'Real-world conversational scenarios, cultural etiquette workshops, and comprehensive interview practice.',
    matches: 'Matches: Documentation & N3',
    accent: '#ef4444',
    iconBg: '#fef2f2',
    iconColor: '#ef4444',
    icon: <BookOpenIcon />,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="why section" id="why">
      <div className="section__head container">
        <h2 className="section__title">Why choose us?</h2>
        <p className="section__subtitle">
          Quality Japanese classes, visa processing, documentation and counselling — proper
          guidance for students building a future abroad.
        </p>
      </div>

      <ul className="why__grid container">
        {REASONS.map((reason) => (
          <li
            className="why-card"
            key={reason.title}
            style={{ '--card-accent': reason.accent }}
          >
            <div
              className="why-card__accent-bar"
              style={{ backgroundColor: reason.accent }}
            />
            <div className="why-card__header">
              <div
                className="why-card__icon-box"
                style={{
                  backgroundColor: reason.iconBg,
                  color: reason.iconColor,
                }}
              >
                {reason.icon}
              </div>
              <div className="why-card__titles">
                <span
                  className="why-card__tag"
                  style={{ color: reason.iconColor }}
                >
                  {reason.tag}
                </span>
                <h3 className="why-card__title">{reason.title}</h3>
              </div>
            </div>

            <p className="why-card__body">{reason.body}</p>

            <div className="why-card__footer">
              <span className="why-card__match-pill">{reason.matches}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
