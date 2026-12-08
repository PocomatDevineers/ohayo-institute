
import { Link } from 'react-router-dom';
import { Icon } from './UI/Icon.jsx';

export default function CallToAction() {
  return (
    <section
      className="relative overflow-hidden bg-navy py-20 sm:py-24"
      id="contact"
    >
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold">
            Your Next Step
          </span>

          <h2 className="mt-7 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Begin Your
            <span className="block text-gold">
              Journey to Japan?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Talk with our team about Japanese language classes,
            study preparation, and the next steps toward your goals.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="premium-button premium-button--primary"
            >
              Book Counselling
              <Icon name="arrowRight" size="sm" />
            </Link>

            <a
              href="tel:+9779846037291"
              className="premium-button border border-white/20 bg-white/5 text-white transition hover:bg-white/10"
            >
              <Icon name="phone" size="sm" />
              Call Our Team
            </a>
          </div>

          <p className="mt-8 text-xs text-white/50">
            Ohayo Educational Institute · Pokhara, Nepal
          </p>
        </div>
      </div>
    </section>
  );
}
