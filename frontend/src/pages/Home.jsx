
import Hero from '../components/Hero.jsx'
import Stats from '../components/Stats.jsx'
import Partners from '../components/Partners.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Journey from '../components/Journey.jsx'
import Services from '../components/Services.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CallToAction from '../components/CallToAction.jsx'

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-section home-section--hero">
        <Hero />
      </section>

      <section className="home-section home-section--stats">
        <Stats />
      </section>

      <section className="home-section home-section--partners">
        <Partners />
      </section>

      <section className="home-section home-section--features">
        <WhyChooseUs />
      </section>

      <section className="home-section home-section--journey">
        <Journey />
      </section>

      <section className="home-section home-section--services">
        <Services />
      </section>

      <section className="home-section home-section--testimonials">
        <Testimonials />
      </section>

      <section className="home-section home-section--cta">
        <CallToAction />
      </section>
    </main>
  )
}
