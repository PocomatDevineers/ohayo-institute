import { useState } from 'react'
import { aboutIntroPhoto, aboutFounderPhoto } from '../assets/index.js'
import Stats from '../components/Stats.jsx'
import './About.css'

function TranslateIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  )
}

function QuoteIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="about__quote-icon"
    >
      <path
        d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 0 4-1.5 6-3 6v2zm13 0c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 0 4-1.5 6-3 6v2z"
        fill="url(#quoteGrad)"
      />
      <defs>
        <linearGradient id="quoteGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f59e0b" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function IconTargetColor() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0284c7"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#0284c7" fillOpacity="0.14" />
      <circle cx="12" cy="12" r="6" fill="#0284c7" fillOpacity="0.22" />
      <circle cx="12" cy="12" r="2" fill="#0284c7" />
    </svg>
  )
}

function IconCompassColor() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#8b5cf6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#8b5cf6" fillOpacity="0.14" />
      <polygon
        points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
        fill="#8b5cf6"
        fillOpacity="0.25"
      />
    </svg>
  )
}

const OBJECTIVES = [
  'To provide quality Japanese language and counselling to the students with the best instructors trained in Japan.',
  'To search for better destination in terms of investment and future job prospective.',
  'To contact students with Japanese language school or college in Japan.',
  'Enroll the students and guide them for documents as required.',
  'To provide culture and traditional knowledge of Japan for the students before entering Japan.',
  'To provide the best teaching materials and best place.',
  'Our services are being supervised by more than 30 years over teaching experienced instructor in Japanese Language.',
  'To provide classes with Japanese Language Proficiency Test (JLPT) N2 Level passed instructor.',
]

const FOUNDER_MESSAGE = {
  en: {
    heading: 'Message from Our Founder / Principal',
    name: 'Shreejan Bhansakarya',
    role: 'Founder & Principal',
    badge: '30+ Years Experience in Japan',
    motto: 'Bridging dreams between Nepal and Japan since 2015',
    button: '日本語 (Japanese)',
    paragraphs: [
      'Everyone has a dream. Especially for young people, how to realize their dreams is one of the most important issues in life. You all study abroad in various countries with hopes for the future. Currently, the number of students studying in Japan is increasing rapidly. Even though we are both Asian countries, there are some differences in culture and religion between Nepal and Japan.',
      'At our institute, many students study basic Japanese language and Japanese culture before studying in Japan. We believe that it is our role to help students get closer to their dreams. It is not easy to acquire not only the language but also the culture and customs of a foreign country, but I believe that if you do, you will gain a lot.',
      'I hope that students studying Japanese language at our institute will achieve their goals through real-life experiences, and grow into people who can become a bridge between Nepal and Japan in education, culture, and economic understanding. Ohayo Educational Institute wholeheartedly welcomes you.',
    ],
  },
  ja: {
    heading: '創設者・校長からのメッセージ',
    name: 'スリージャン・バンサカリヤ',
    role: '創設者兼校長',
    badge: '日本での教育経験30年以上',
    motto: '2015年創業 — ネパールと日本の架け橋として',
    button: 'English',
    paragraphs: [
      '誰にでも夢があります。特に若い方々にとって、その夢をどのように実現するかは人生において最も大切なテーマの一つです。皆さんは未来への希望を胸に、さまざまな国へ留学されます。現在、日本へ留学する学生の数は急速に増加しています。同じアジアの国同士とはいえ、ネパールと日本の間には文化や宗教においていくつかの違いがあります。',
      '当学院では、日本へ留学する前に多くの学生が基礎的な日本語と日本文化を学んでいます。学生の皆さんがそれぞれの夢に一歩でも近づけるようサポートすることが、私たちの使命であると考えております。外国の言語だけでなく文化や習慣を身につけることは決して容易ではありませんが、それを乗り越えた先には数多くの実りある学びと経験が得られると信じています。',
      '当学院で日本語を学ぶ学生の皆さんが、実際の体験を通じて目標を達成し、教育・文化・経済の相互理解においてネパールと日本の架け橋となる人材へと成長されることを心より願っております。オハヨウ・エデュケーショナル・インスティテュートは、皆さんの挑戦を心より歓迎いたします。',
    ],
  },
}

export default function About() {
  const [isJapanese, setIsJapanese] = useState(false)
  const currentMessage = isJapanese ? FOUNDER_MESSAGE.ja : FOUNDER_MESSAGE.en

  return (
    <div className="about">
      <header className="about__banner">
        <h1>About Us</h1>
      </header>

      <section className="about__intro section section--slate">
        <div className="about__intro-grid container">
          <div className="about__intro-photo">
            <img src={aboutIntroPhoto} alt="City skyline representing Japan" />
          </div>
          <div className="about__intro-copy">
            <p className="about__eyebrow">Introduction</p>
            <h2>Ohayo Educational Institute</h2>
            <p>
              Ohayo Educational Institute Pvt. Ltd. was established in 2015 A.D. and authorized by
              the Ministry of Education, Science and Technology of Nepal. The word "Ohayo" is a
              Japanese word which means "Good morning." As we all know, "Morning shows the day" —
              so our daily activities start early morning, which is why we kept "Ohayo" as the
              name of the institute.
            </p>
            <p>
              Our institute is located in Newroad, Pokhara-9, Kaski, Nepal. We provide basic to
              diploma-level Japanese language classes for students who are interested and capable
              of studying in Japan. We have a good relationship with several Japanese language
              schools and colleges, through which we give counselling to students who are able to
              go to Japan for study and introduce them to those institutions.
            </p>
            <p>
              The office is equipped with a library of Japanese books and free Wi-Fi so students
              can use them for their preparation. Instructors and counsellors at this institute
              are client-friendly, supportive, and well trained from Japan.
            </p>
          </div>
        </div>
      </section>

      <section className="about__scope section" id="scope">
        <div className="section__head container">
          <h2 className="section__title">Our organization scope and objective</h2>
          <p className="section__subtitle">
            Dedicated to providing transparent guidance, top-tier Japanese language instruction, and lifetime student mentorship.
          </p>
        </div>

        <div className="about__scope-grid container">
          <div
            className="about__scope-card"
            style={{
              '--card-accent': '#0284c7',
              '--card-bg': '#f0f9ff',
              '--card-border': '#bae6fd',
            }}
          >
            <div className="about__scope-card-header">
              <div className="about__scope-icon-box">
                <IconTargetColor />
              </div>
              <div className="about__scope-header-text">
                <span className="about__scope-pill">Mission & Goals</span>
                <h3>Our Objective</h3>
              </div>
            </div>

            <ul className="about__obj-list">
              {OBJECTIVES.map((item, idx) => (
                <li className="about__obj-item" key={item}>
                  <span className="about__obj-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="about__obj-text">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="about__scope-card"
            style={{
              '--card-accent': '#8b5cf6',
              '--card-bg': '#f5f3ff',
              '--card-border': '#ddd6fe',
            }}
          >
            <div className="about__scope-card-header">
              <div className="about__scope-icon-box">
                <IconCompassColor />
              </div>
              <div className="about__scope-header-text">
                <span className="about__scope-pill">End-to-End Support</span>
                <h3>Our Scope</h3>
              </div>
            </div>

            <div className="about__scope-steps">
              <div className="about__scope-step">
                <div className="about__step-header">
                  <span className="about__step-badge">1</span>
                  <h4 className="about__step-title">Profile Assessment & Guidance</h4>
                </div>
                <p className="about__step-desc">
                  Our institute provides complete support from pre-visa to post-landing, helping
                  students throughout their journey to study abroad. Since every student has different
                  academic qualifications, financial backgrounds, and career goals, we first assess
                  their profile and recommend suitable countries, schools, and programs.
                </p>
              </div>

              <div className="about__scope-step">
                <div className="about__step-header">
                  <span className="about__step-badge">2</span>
                  <h4 className="about__step-title">Language Training & Documentation</h4>
                </div>
                <p className="about__step-desc">
                  After the student and parents make a decision, we provide Japanese language training
                  and guidance to meet the required criteria. Once the requirements are fulfilled, we
                  assist with document preparation and verification before forwarding the application
                  to the selected language school or college.
                </p>
              </div>

              <div className="about__scope-step">
                <div className="about__step-header">
                  <span className="about__step-badge">3</span>
                  <h4 className="about__step-title">Admission, Visa & Post-Landing Settlement</h4>
                </div>
                <p className="about__step-desc">
                  We continue to support students through the admission, visa, and pre-departure
                  process. After they arrive, we also provide post-landing guidance to help them settle
                  into their new environment and start their academic journey with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      <section className="about__founder section section--cream">
        <div className="container about__founder-head">
          <span className="about__founder-badge">Leadership & Vision</span>
          <h2>{currentMessage.heading}</h2>
        </div>

        <div className="about__founder-card container">
          {/* Decorative quote icon watermark */}
          <QuoteIcon />

          {/* Founder photo with colorful glowing ring */}
          <div className="about__founder-avatar-wrap">
            <img
              className="about__founder-photo"
              src={aboutFounderPhoto}
              alt="Shreejan Bhansakarya, Founder and Principal"
            />
          </div>

          {/* Founder designation and name */}
          <div className="about__founder-meta">
            <h3 className="about__founder-name">{currentMessage.name}</h3>
            <p className="about__founder-role">{currentMessage.role}</p>
            <span className="about__founder-pill">{currentMessage.badge}</span>
          </div>

          {/* Founder message quote */}
          <div className="about__founder-quote" lang={isJapanese ? 'ja' : 'en'}>
            {currentMessage.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Founder footer motto & translate button below message */}
          <div className="about__founder-footer">
            <div className="about__founder-divider" />
            <p className="about__founder-motto">“{currentMessage.motto}”</p>
            <button
              type="button"
              className="about__translate-btn"
              onClick={() => setIsJapanese((prev) => !prev)}
              aria-label="Toggle language translation"
            >
              <TranslateIcon />
              <span>{currentMessage.button}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}