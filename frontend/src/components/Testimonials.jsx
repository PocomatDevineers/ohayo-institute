import { useState, useEffect, useRef, useCallback } from 'react'
import { starsFive } from '../assets/index.js'
import { fetchTestimonials, fallbackTestimonials } from '../api/testimonialsApi.js'
import './Testimonials.css'

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'S'
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

function getVisibleCardsCount() {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth <= 680) return 1
  if (window.innerWidth <= 1080) return 2
  return 3
}

function FeedbackAvatar({ name, avatar }) {
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setImgError(false)
  }, [avatar])

  if (!avatar || imgError) {
    return (
      <div className="feedback__avatar feedback__avatar--initials" aria-hidden="true">
        {getInitials(name)}
      </div>
    )
  }

  return (
    <img
      className="feedback__avatar"
      src={avatar}
      alt={name}
      onError={() => setImgError(true)}
    />
  )
}

function FeedbackStars({ rating = 5 }) {
  const score = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)))
  if (score === 5) {
    return <img className="feedback__stars" src={starsFive} alt="Rated 5 out of 5" />
  }

  return (
    <div className="feedback__stars--custom" aria-label={`Rated ${score} out of 5`}>
      {'★'.repeat(score)}
      <span className="feedback__stars--empty">{'★'.repeat(5 - score)}</span>
    </div>
  )
}

export default function Testimonials() {
  const [feedback, setFeedback] = useState(fallbackTestimonials)
  const [visibleCount, setVisibleCount] = useState(getVisibleCardsCount)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  useEffect(() => {
    let mounted = true
    fetchTestimonials().then((data) => {
      if (mounted && Array.isArray(data) && data.length > 0) {
        setFeedback(data)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCardsCount())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const effectiveVisible = Math.min(visibleCount, Math.max(feedback.length, 1))
  const maxIndex = Math.max(0, feedback.length - effectiveVisible)

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  const handleNext = useCallback(() => {
    if (maxIndex === 0) return
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  const handlePrev = useCallback(() => {
    if (maxIndex === 0) return
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }, [maxIndex])

  useEffect(() => {
    if (maxIndex === 0 || isPaused) return
    const timer = setInterval(handleNext, 4500)
    return () => clearInterval(timer)
  }, [maxIndex, isPaused, handleNext])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    setIsPaused(true)
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX
      if (diff > 45) handleNext()
      else if (diff < -45) handlePrev()
      touchStartX.current = null
    }
    setIsPaused(false)
  }

  return (
    <section
      className="testimonials section section--slate"
      id="feedback"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <h2 className="testimonials__title">Our student feedback</h2>

      <div
        className="testimonials__slider container"
        role="region"
        aria-roledescription="carousel"
        aria-label="Student feedback slider"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {maxIndex > 0 && (
          <button
            type="button"
            className="testimonials__nav testimonials__nav--prev"
            onClick={handlePrev}
            aria-label="Previous feedback"
          >
            &#8249;
          </button>
        )}

        <div
          className="testimonials__viewport"
          style={{ '--cards-per-view': effectiveVisible }}
        >
          <ul
            className="testimonials__track"
            style={{
              transform: `translateX(calc(-${currentIndex} * ((100% + 28px) / ${effectiveVisible})))`,
            }}
          >
            {feedback.map((item) => (
              <li className="feedback" key={item._id || item.name}>
                <FeedbackAvatar name={item.name} avatar={item.avatar} />
                <p className="feedback__name">{item.name}</p>
                <FeedbackStars rating={item.rating} />
                <p className="feedback__quote">{item.quote}</p>
              </li>
            ))}
          </ul>
        </div>

        {maxIndex > 0 && (
          <button
            type="button"
            className="testimonials__nav testimonials__nav--next"
            onClick={handleNext}
            aria-label="Next feedback"
          >
            &#8250;
          </button>
        )}
      </div>

      {maxIndex > 0 && (
        <div className="testimonials__dots" role="tablist" aria-label="Feedback slides">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={currentIndex === idx}
              aria-label={`Show feedback slide ${idx + 1}`}
              className={`testimonials__dot ${currentIndex === idx ? 'is-active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
