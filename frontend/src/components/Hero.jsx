import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides, heroPhoto } from '../assets/index.js'
import './Hero.css'

const BASE_SLIDES =
  heroSlides && heroSlides.length > 0
    ? heroSlides
    : [{ src: heroPhoto, alt: 'Mount Fuji rising behind a Japanese city at dusk' }]

// Append the first slide at the end to create a seamless infinite forward sliding loop
const SLIDES = [...BASE_SLIDES, BASE_SLIDES[0]]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const timerRef = useRef(null)

  // Always auto slide automatically
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIsTransitioning(true)
      setCurrentIndex((prev) => prev + 1)
    }, 3000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  // When transition ends on the clone slide, silently snap back to index 0
  const handleTransitionEnd = () => {
    if (currentIndex >= BASE_SLIDES.length) {
      setIsTransitioning(false)
      setCurrentIndex(0)
    }
  }

  const handleNext = () => {
    setIsTransitioning(true)
    setCurrentIndex((prev) => prev + 1)
  }

  const handlePrev = () => {
    setIsTransitioning(true)
    setCurrentIndex((prev) => {
      if (prev === 0) return BASE_SLIDES.length - 1
      return prev - 1
    })
  }

  const handleDotClick = (idx) => {
    setIsTransitioning(true)
    setCurrentIndex(idx)
  }

  const activeDotIndex = currentIndex % BASE_SLIDES.length

  return (
    <section className="hero" id="home">
      <div className="hero__inner container">
        <div className="hero__copy">
          <h1 className="hero__title">
            Ohayo Educational
            <br />
            Institute
          </h1>
          <p className="hero__lead">
            The best Japanese institute in Pokhara. We turn your plan to study in Japan into a
            place, with language classes that lead to a visa.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--amber" to="/contact">
              Book counselling
            </Link>
            <Link className="btn btn--outline" to="/contact">
              Join classes
            </Link>
          </div>
        </div>

        <div
          className="hero__media"
          role="region"
          aria-label="Image slider of Ohayo Institute"
        >
          <div className="hero__slider-frame">
            <div
              className={`hero__slider-track ${isTransitioning ? 'hero__slider-track--animated' : ''}`}
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTransitionEnd={handleTransitionEnd}
            >
              {SLIDES.map((slide, idx) => (
                <div className="hero__slide" key={idx}>
                  <img
                    className="hero__photo"
                    src={slide.src}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              type="button"
              className="hero__nav-btn hero__nav-btn--prev"
              onClick={handlePrev}
              aria-label="Previous slide"
            >
              &#8249;
            </button>
            <button
              type="button"
              className="hero__nav-btn hero__nav-btn--next"
              onClick={handleNext}
              aria-label="Next slide"
            >
              &#8250;
            </button>

            {/* Indicator Dots */}
            <div className="hero__dots" role="tablist" aria-label="Slide indicators">
              {BASE_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`hero__dot ${idx === activeDotIndex ? 'hero__dot--active' : ''}`}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  role="tab"
                  aria-selected={idx === activeDotIndex}
                />
              ))}
            </div>
          </div>

          {/* Badges positioned on outer corners matching user mockup */}
          <div className="hero__badge hero__badge--visa">
            <strong>98%</strong>
            <span>Visa Success Rate</span>
          </div>
          <div className="hero__badge hero__badge--students">
            <strong>500+</strong>
            <span>Students Sent to Japan</span>
          </div>
        </div>
      </div>
    </section>
  )
}
