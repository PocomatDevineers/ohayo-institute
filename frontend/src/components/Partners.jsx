
import { partnerLogos } from '../assets/index.js';

export default function Partners() {
  if (!partnerLogos?.length) return null;

  const track = [...partnerLogos, ...partnerLogos];

  return (
    <section className="section bg-white" id="partners">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Our Network</span>

          <h2 className="section__title">
            Our Affiliated Institutes
            <span className="block text-red">Across Japan</span>
          </h2>

          <p className="section__subtitle">
            We work with educational institutions to help students
            explore suitable study opportunities in Japan.
          </p>
        </div>

        <div className="overflow-hidden">
          <ul className="partner-marquee flex w-max items-center">
            {track.map((partner, index) => (
              <li
                key={`${partner.src}-${index}`}
                className="flex w-48 shrink-0 items-center justify-center px-5 sm:w-56 md:w-64"
              >
                <div className="flex h-28 w-full items-center justify-center rounded-xl border border-border bg-white p-5 transition hover:border-gold/60">
                  <img
                    src={partner.src}
                    alt={
                      index < partnerLogos.length
                        ? partner.alt
                        : ''
                    }
                    loading="lazy"
                    className="max-h-16 max-w-full object-contain"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
