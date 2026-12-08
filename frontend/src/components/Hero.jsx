
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides, heroPhoto } from '../assets/index.js';
import { Icon } from './UI/Icon.jsx';

const BASE_SLIDES =
  heroSlides?.length > 0
    ? heroSlides
    : [
        {
          src: heroPhoto,
          alt: 'Japanese city and Mount Fuji',
        },
      ];

const SLIDES = [...BASE_SLIDES, BASE_SLIDES[0]];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    const startTimer = () => {
      clearInterval(timerRef.current);

      timerRef.current = setInterval(() => {
        setTransitionEnabled(true);
        setCurrentIndex((index) => index + 1);
      }, 5000);
    };

    startTimer();

    return () => clearInterval(timerRef.current);
  }, []);

  const resetTimer = () => {
    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTransitionEnabled(true);
      setCurrentIndex((index) => index + 1);
    }, 5000);
  };

  const nextSlide = () => {
    setTransitionEnabled(true);
    setCurrentIndex((index) => index + 1);
    resetTimer();
  };

  const previousSlide = () => {
    setTransitionEnabled(true);

    setCurrentIndex((index) => {
      if (index === 0) {
        return BASE_SLIDES.length - 1;
      }

      return index - 1;
    });

    resetTimer();
  };

  const goToSlide = (index) => {
    setTransitionEnabled(true);
    setCurrentIndex(index);
    resetTimer();
  };

  const handleTransitionEnd = () => {
    if (currentIndex === BASE_SLIDES.length) {
      setTransitionEnabled(false);
      setCurrentIndex(0);
    }
  };

  const activeIndex = currentIndex % BASE_SLIDES.length;

  return (
    <section className="relative overflow-hidden bg-ivory px-10" id="home">
      <div className="container grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-24">
        {/* Hero content */}
        <div className="relative z-10">
          <span className="section__eyebrow">
            <span className="h-2 w-2 rounded-full bg-red" />
            Your Future Begins in Japan
          </span>

          <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Build Your
            <span className="block text-red"> Future in Japan</span>
            with Ohayo
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Learn Japanese, prepare your documents, and receive trusted
            guidance for your study journey in Japan.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="premium-button premium-button--primary"
            >
              Book Free Counselling
              <Icon name="arrowRight" size="sm" />
            </Link>

            <Link
              to="/services"
              className="premium-button premium-button--secondary"
            >
              Explore Our Services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <Icon name="checkCircle" size="sm" className="text-red" />
              Personal Guidance
            </span>

            <span className="inline-flex items-center gap-2">
              <Icon name="checkCircle" size="sm" className="text-red" />
              Japanese Language Classes
            </span>
          </div>
        </div>

        {/* Hero slider */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-gold/20 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white shadow-2xl shadow-navy/10">
            <div
              className={`hero-slider-track ${
                transitionEnabled ? '' : 'no-transition'
              }`}
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {SLIDES.map((slide, index) => (
                <div className="hero-slider-slide" key={index}>
                  <img
                    src={slide.src}
                    alt={slide.alt || 'Ohayo Educational Institute'}
                    className="h-[340px] w-full object-cover sm:h-[460px] lg:h-[540px]"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              ))}
            </div>

            {/* Image overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />

            {/* Slider controls */}
            {BASE_SLIDES.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-white"
                >
                  <Icon name="chevronLeft" size="lg" />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-white"
                >
                  <Icon name="chevronRight" size="lg" />
                </button>

                <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
                  {BASE_SLIDES.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => goToSlide(index)}
                      aria-label={`Show image ${index + 1}`}
                      aria-current={index === activeIndex}
                      className={`h-2 rounded-full transition-all ${
                        index === activeIndex
                          ? 'w-7 bg-white'
                          : 'w-2 bg-white/60 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Small trust label */}
          <div className="absolute -bottom-5 left-5 rounded-xl border border-border bg-white px-5 py-3 shadow-lg sm:left-8">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Established
            </p>
            <p className="mt-1 font-display text-xl font-bold text-navy">
              Since 2015
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
