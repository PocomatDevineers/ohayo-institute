import { useState } from 'react'
import { aboutIntroPhoto, aboutFounderPhoto } from '../assets/index.js'
import Stats from '../components/Stats.jsx'
import { Button } from '../components/UI/Button'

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
    badge: '30+ Years Experience in Japanese lanugage',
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
    badge: "日本語で30年以上の教育経験",
    motto: '2015年創業 — ネパールと日本の架け橋として',
    button: 'English',
    paragraphs: [
      '誰にでも夢があります。特に若い方々にとって、その夢をどのように実現するかは人生において最も大切なテーマの一つです。皆さんは未来への希望を胸に、さまざまな国へ留学されます。現在、日本へ留学する学生の数は急速に増加しています。同じアジアの国同士とはいえ、ネパールと日本の間には文化や宗教においていくつかの違いがあります。',
      '当学院では、日本へ留学する前に多くの学生が基礎的な日本語と日本文化を学んでいます。学生の皆さんがそれぞれの夢に一歩でも近づけるようサポートすることが、私たちの使命であると考えております。外国の言語だけでなく文化や習慣を身につけることは決して容易ではありませんが、それを乗り越えた先には数多くの実りある学びと経験が得られると信じています。',
      '当学院で日本語を学ぶ学生の皆さんが、実際の体験を通じて目標を達成し、教育・文化・経済の相互理解においてネパールと日本の架け橋となる人材へと成長されることを心より願っております。オハヨウ・エデュケーショナル・インスティテュートは、皆さんの挑戦を心より歓迎いたします。',
    ],
  },
}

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

function IconTargetColor() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#A17B39"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#C9A45C" fillOpacity="0.14" />
      <circle cx="12" cy="12" r="6" fill="#C9A45C" fillOpacity="0.22" />
      <circle cx="12" cy="12" r="2" fill="#A17B39" />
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
      stroke="#193746"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#193746" fillOpacity="0.08" />
      <polygon
        points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
        fill="#193746"
        fillOpacity="0.2"
      />
    </svg>
  )
}

export default function About() {
  const [isJapanese, setIsJapanese] = useState(false)

  const currentMessage = isJapanese
    ? FOUNDER_MESSAGE.ja
    : FOUNDER_MESSAGE.en

  const scopeSteps = [
    {
      title: 'Profile Assessment & Guidance',
      text: 'Our institute provides support from pre-visa to post-landing. We assess each student’s academic qualifications, financial background, and career goals to help identify suitable study options.',
    },
    {
      title: 'Language Training & Documentation',
      text: 'We provide Japanese language training and guidance on required criteria. When requirements are fulfilled, we assist with document preparation and verification before forwarding applications to the selected school or college.',
    },
    {
      title: 'Admission, Visa & Post-Landing Support',
      text: 'We guide students through admission, visa, and pre-departure steps. After arrival, we also provide post-landing guidance to help them settle into their new environment.',
    },
  ]

  return (
    <main className="about-page overflow-x-clip bg-[#FBFAF7] text-[#193746]">

      {/* Hero / Page Introduction */}
      <section className="relative isolate overflow-hidden border-b border-[#EAE5DB] bg-[#F4F1E9]">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#D9B76E]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-36 -left-24 h-72 w-72 rounded-full bg-[#B63A46]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A17B39]">
              <span className="h-px w-8 bg-[#C9A45C]" />
              Welcome to Ohayo
            </p>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#193746] sm:text-5xl lg:text-6xl">
              A trusted beginning
              <span className="mt-2 block text-[#B63A46]">
                for your Japan journey.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#647681] sm:text-lg sm:leading-8">
              Learn about our institute, our purpose, and the people committed
              to helping students prepare for their future in Japan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-medium text-[#526875]">
              <span className="rounded-full border border-[#E1D8C7] bg-white/75 px-4 py-2">
                Established in 2015
              </span>

              <span className="rounded-full border border-[#E1D8C7] bg-white/75 px-4 py-2">
                Pokhara, Nepal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Institute Introduction */}
      <section
        id="intro"
        className="scroll-mt-28 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">

          {/* Introduction Image */}
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-3xl border border-[#C9A45C]/40 sm:-bottom-5 sm:-left-5" />

            <div className="relative overflow-hidden rounded-[1.75rem] bg-[#E9E4D9] shadow-[0_24px_70px_-35px_rgba(25,55,70,0.35)]">
              <img
                src={aboutIntroPhoto}
                alt="Japan, the destination that inspires our students"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur sm:inset-x-6 sm:bottom-6 sm:p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A17B39]">
                  Our purpose
                </p>

                <p className="mt-1 text-sm font-semibold leading-6 text-[#193746] sm:text-base">
                  Helping students prepare for opportunities in Japan.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction Content */}
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F0E8D8] px-3.5 py-1.5 text-xs font-semibold text-[#946D2E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]" />
              About the Institute
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-[#193746] sm:text-4xl">
              Ohayo Educational Institute
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#647681] sm:text-base sm:leading-8">
              <p>
                Ohayo Educational Institute Pvt. Ltd. was established in
                2015 A.D. and authorized by the Ministry of Education,
                Science and Technology of Nepal. The word “Ohayo” is
                Japanese for “Good morning.” The idea that morning shows
                the day inspired the institute’s name and its early-starting
                daily activities.
              </p>

              <p>
                Located in Newroad, Pokhara-9, Kaski, Nepal, the institute
                provides basic to diploma-level Japanese language classes
                for students interested in and capable of studying in Japan.
                We maintain relationships with Japanese language schools
                and colleges and counsel students about suitable study
                pathways.
              </p>

              <p>
                Our office includes a library of Japanese books and free
                Wi-Fi for students’ preparation. Our instructors and
                counsellors are supportive and trained in Japan.
              </p>
            </div>

            {/* Institute Details */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#EAE5DB] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B39]">
                  Founded
                </p>

                <p className="mt-1 text-lg font-bold text-[#193746]">
                  2015 A.D.
                </p>
              </div>

              <div className="rounded-2xl border border-[#EAE5DB] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A17B39]">
                  Based in
                </p>

                <p className="mt-1 text-lg font-bold text-[#193746]">
                  Pokhara, Nepal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives and Scope */}
      <section
        id="scope"
        className="scroll-mt-28 border-y border-[#EAE5DB] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Section Heading */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B39]">
              What guides us
            </p>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#193746] sm:text-4xl lg:text-5xl">
              Our objectives &amp; scope
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#647681] sm:text-lg sm:leading-8">
              Our work combines Japanese language education with practical
              guidance throughout a student’s preparation journey.
            </p>
          </div>

          {/* Objectives and Scope Cards */}
          <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">

            {/* Objectives */}
            <article className="rounded-[1.75rem] border border-[#EAE5DB] bg-[#FBFAF7] p-6 sm:p-8 lg:p-9">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0E8D8] text-[#A17B39]">
                  <IconTargetColor />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A17B39]">
                    Mission &amp; goals
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#193746] sm:text-2xl">
                    Our Objectives
                  </h3>
                </div>
              </div>

              <ul className="mt-7 space-y-4">
                {OBJECTIVES.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#A17B39] ring-1 ring-[#E6DCC9]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <p className="text-sm leading-6 text-[#647681] sm:text-[15px]">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </article>

            {/* Scope */}
            <article className="rounded-[1.75rem] border border-[#DCE5E8] bg-[#F4F8F9] p-6 sm:p-8 lg:p-9">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3ECEF] text-[#193746]">
                  <IconCompassColor />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#66808D]">
                    Student support
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#193746] sm:text-2xl">
                    Our Scope
                  </h3>
                </div>
              </div>

              <ol className="mt-7 space-y-6">
                {scopeSteps.map((step, idx) => (
                  <li key={step.title} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#193746] ring-1 ring-[#DCE5E8]">
                      {idx + 1}
                    </span>

                    <div className="min-w-0">
                      <h4 className="font-semibold leading-6 text-[#193746]">
                        {step.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-[#647681] sm:text-[15px]">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </section>

      {/* Institute Statistics */}
      <section className="py-8 sm:py-12">
        <Stats />
      </section>

      {/* Founder Message */}
      <section
        id="founder"
        className="scroll-mt-28 bg-[#F4F1E9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Founder Section Heading */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B39]">
              Leadership &amp; vision
            </p>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#193746] sm:text-4xl lg:text-5xl">
              {currentMessage.heading}
            </h2>
          </div>

          {/* Founder Card */}
          <article className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#E6DDCE] bg-white shadow-[0_30px_90px_-45px_rgba(25,55,70,0.35)]">
            <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">

              {/* Founder Profile */}
              <div className="relative flex flex-col items-center justify-center bg-[#193746] px-6 py-10 text-center sm:px-10 lg:px-8">
                <div
                  className="absolute inset-0 opacity-20"
                  aria-hidden="true"
                >
                  <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full border border-[#D9B76E]" />

                  <div className="absolute -bottom-20 -right-16 h-56 w-56 rounded-full border border-[#D9B76E]" />
                </div>

                <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white/80 bg-white shadow-xl sm:h-44 sm:w-44">
                  <img
                    src={aboutFounderPhoto}
                    alt="Shreejan Bhansakarya, Founder and Principal"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <h3 className="relative mt-6 text-xl font-bold text-white sm:text-2xl">
                  {currentMessage.name}
                </h3>

                <p className="relative mt-2 text-sm text-white/70">
                  {currentMessage.role}
                </p>

                <span className="relative mt-5 rounded-full border border-[#D9B76E]/40 bg-white/5 px-4 py-2 text-xs font-medium text-[#E8D2A2]">
                  {currentMessage.badge}
                </span>
              </div>

              {/* Founder Message Content */}
              <div className="min-w-0 p-6 sm:p-9 lg:p-12">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#A17B39]">
                    A message to our students
                  </span>

                  <span
                    className="hidden text-3xl leading-none text-[#D9B76E] sm:block"
                    aria-hidden="true"
                  >
                    “
                  </span>
                </div>

                <div
                  className="space-y-5"
                  lang={isJapanese ? 'ja' : 'en'}
                >
                  {currentMessage.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-7 text-[#647681] sm:text-base sm:leading-8"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Founder Motto and Language Toggle */}
                <div className="mt-8 border-t border-[#EAE5DB] pt-6">
                  <p className="text-center text-sm italic leading-6 text-[#526875] sm:text-left">
                    “{currentMessage.motto}”
                  </p>

                  <div className="mt-5 flex justify-center sm:justify-start">
                    <Button
                      variant="ghost"
                      size="md"
                      iconStart={<TranslateIcon />}
                      onClick={() =>
                        setIsJapanese((previous) => !previous)
                      }
                      aria-label="Toggle founder message language"
                    >
                      {currentMessage.button}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}