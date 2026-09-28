import { partnerLogos } from '../assets/index.js'
import './Partners.css'

export default function Partners() {
  /* The track is rendered twice so the marquee can loop seamlessly. */
  const track = [...partnerLogos, ...partnerLogos]

  return (
    <section className="partners section section--cream" id="partners">
      <h2 className="partners__title">Our affiliated institutes in Japan</h2>

      <div className="partners__viewport">
        <ul className="partners__track">
          {track.map((item, index) => (
            <li className="partners__item" key={`${item.src}-${index}`}>
              <img src={item.src} alt={index < partnerLogos.length ? item.alt : ''} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

