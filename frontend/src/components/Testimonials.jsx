
import { useState, useEffect, useCallback } from 'react';
import { useTestimonials } from '../hooks/queries/useInstituteQueries';
import { Icon } from './UI/Icon.jsx';
import Avatar from './UI/Avatar.jsx';

function normalizeTestimonials(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.data)) {
    return response.data.data;
  }

  return [];
}

function getVisibleCount() {
  if (typeof window === 'undefined') return 1;

  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;

  return 1;
}

export default function Testimonials() {
  const {
    data: response,
    isLoading,
    isError,
  } = useTestimonials();

  const testimonials = normalizeTestimonials(response);

  const [visible, setVisible] = useState(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(
    0,
    testimonials.length - visible
  );

  useEffect(() => {
    const handleResize = () => {
      setVisible(getVisibleCount());
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    setCurrentIndex((index) => Math.min(index, maxIndex));
  }, [maxIndex]);

  const next = useCallback(() => {
    setCurrentIndex((index) =>
      index >= maxIndex ? 0 : index + 1
    );
  }, [maxIndex]);

  const previous = useCallback(() => {
    setCurrentIndex((index) =>
      index <= 0 ? maxIndex : index - 1
    );
  }, [maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const timer = setInterval(next, 6000);

    return () => clearInterval(timer);
  }, [paused, maxIndex, next]);

  if (isLoading) {
    return (
      <section className="section bg-ivory" id="feedback">
        <div className="container">
          <div className="section__head">
            <span className="section__eyebrow">Student Stories</span>
            <h2 className="section__title">Student Feedback</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="section bg-ivory"
      id="feedback"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">Student Stories</span>

          <h2 className="section__title">
            Experiences from
            <span className="block text-red">Our Students</span>
          </h2>

          <p className="section__subtitle">
            Read about the experiences of students
            who have learned and prepared with Ohayo.
          </p>
        </div>

        {isError ? (
          <div className="rounded-2xl border border-border bg-white p-10 text-center">
            <p className="text-muted">
              Student feedback could not be loaded.
            </p>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="rounded-2xl border border-border bg-white p-10 text-center">
            <Icon
              name="messageSquare"
              size="xl"
              className="mx-auto mb-4 text-gold"
            />

            <h3 className="font-display text-xl font-bold text-navy">
              Student Stories Coming Soon
            </h3>

            <p className="mt-3 text-sm text-muted">
              We look forward to sharing student experiences here.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-hidden px-10">


              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentIndex * (100 / visible)}%)`,
                }}
              >
                {testimonials.map((item) => (
                  <div
                    key={item._id || item.id}
                    className="shrink-0 px-2 py-3"
                    style={{ width: `${100 / visible}%` }}
                  >
                    <article className="group relative flex min-h-[270px] flex-col items-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6">

                      {/* Decorative quote */}
                      <span className="absolute right-4 top-2 font-serif text-6xl leading-none text-blue-50">
                        “
                      </span>

                      {/* Avatar */}
                      <div className="relative z-10 mb-3 rounded-full bg-gradient-to-br from-blue-600 to-amber-400 p-[2px]">
                        <div className="rounded-full bg-white p-[2px]">
                          <Avatar
                            avatar={item.avatar}
                            name={item.name}
                            size="lg"
                            className="rounded-full"
                          />
                        </div>
                      </div>

                      {/* Name */}
                      <h3 className="relative z-10 text-base font-bold text-slate-900">
                        {item.name}
                      </h3>

                      {/* Location */}
                      {item.location && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                          <Icon name="mapPin" size="xs" />
                          {item.location}
                        </p>
                      )}

                      {/* Fixed rating stars */}
                      <div
                        className="mt-3 flex items-center gap-1"
                        aria-label={`Rating ${item.rating || 5} out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, index) => (
                          <svg
                            key={index}
                            viewBox="0 0 24 24"
                            className={`h-4 w-4 ${index < (item.rating ?? 5)
                                ? "fill-amber-400 text-amber-400"
                                : "fill-slate-200 text-slate-200"
                              }`}
                            aria-hidden="true"
                          >
                            <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" />
                          </svg>
                        ))}
                      </div>

                      {/* Testimonial */}
                      <p className="mt-3 text-[13px] leading-6 text-slate-600">
                        “{item.quote || item.message}”
                      </p>

                      {/* Footer */}
                      <div className="mt-auto pt-4">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-600">
                          Student Experience
                        </span>
                      </div>
                    </article>
                  </div>
                ))}
              </div>


            </div>

            {maxIndex > 0 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous testimonials"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy transition hover:border-red hover:text-red"
                >
                  <Icon name="chevronLeft" size="lg" />
                </button>

                <span className="text-xs font-medium text-muted">
                  {currentIndex + 1} / {maxIndex + 1}
                </span>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonials"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy transition hover:border-red hover:text-red"
                >
                  <Icon name="chevronRight" size="lg" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
