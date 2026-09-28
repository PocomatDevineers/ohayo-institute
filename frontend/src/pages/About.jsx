import { aboutIntroPhoto, aboutFounderPhoto } from '../assets/index.js'
import Stats from '../components/Stats.jsx'
import './About.css'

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

export default function About() {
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
              Japanese word which means "Good morning." As we all know, "Morning shows the day" â€”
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
        <h2 className="about__scope-title">Our organization scope and objective</h2>
        <div className="about__scope-grid container">
          <div className="about__scope-card">
            <h3>Our Objective</h3>
            <ol>
              {OBJECTIVES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
          <div className="about__scope-card">
            <h3>Our Scope</h3>
            <p>
              Our institute provides complete support from pre-visa to post-landing, helping
              students throughout their journey to study abroad. Since every student has different
              academic qualifications, financial backgrounds, and career goals, we first assess
              their profile and recommend suitable countries, schools, and programs.
            </p>
            <p>
              After the student and parents make a decision, we provide Japanese language training
              and guidance to meet the required criteria. Once the requirements are fulfilled, we
              assist with document preparation and verification before forwarding the application
              to the selected language school or college.
            </p>
            <p>
              We continue to support students through the admission, visa, and pre-departure
              process. After they arrive, we also provide post-landing guidance to help them settle
              into their new environment and start their academic journey with confidence.
            </p>
          </div>
        </div>
      </section>

      <Stats />

      <section className="about__founder section section--cream">
        <div className="container about__founder-head">
          <h2>Message from Our Founder / Principal</h2>
        </div>

        <div className="about__founder-card container">
          <img className="about__founder-photo" src={aboutFounderPhoto} alt="Shreejan Bhansakarya, Founder and Principal" />
          <div className="about__founder-quote">
            <p>
              Everyone has a dream. Especially for young people, how to realize their dreams is one
              of the most important issues in life. You all study abroad in various countries with
              hopes for the future. Currently, the number of students studying in Japan is
              increasing rapidly. Even though we are both Asian countries, there are some
              differences in culture and religion between Nepal and Japan.
            </p>
            <p>
              At our institute, many students study basic Japanese language and Japanese culture
              before studying in Japan. We believe that it is our role to help students get closer
              to their dreams. It is not easy to acquire not only the language but also the culture
              and customs of a foreign country, but I believe that if you do, you will gain a lot.
            </p>
            <p>
              I hope that students studying Japanese language at our institute will achieve their
              goals through real-life experiences, and grow into people who can become a bridge
              between Nepal and Japan in education, culture, and economic understanding. Ohayo
              Educational Institute wholeheartedly welcomes you.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

