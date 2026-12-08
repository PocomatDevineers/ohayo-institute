
import {
  memo,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from 'react';

import {
  useGallery,
  useGalleryCategories,
} from '../hooks/queries/useInstituteQueries';

function GalleryIcon({ name, size = 22 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const icons = {
    close: (
      <>
        <path d="m18 6-12 12" />
        <path d="m6 6 12 12" />
      </>
    ),
    previous: <path d="m15 18-6-6 6-6" />,
    next: <path d="m9 18 6-6-6-6" />,
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
    refresh: (
      <>
        <path d="M20 7v5h-5" />
        <path d="M4 17v-5h5" />
        <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12" />
        <path d="M18.4 15a7 7 0 0 1-11.6 2L4 12" />
      </>
    ),
  };

  return <svg {...common}>{icons[name]}</svg>;
}

const Gallery = memo(function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const {
    data: galleryResponse,
    isLoading,
    isError,
    refetch,
  } = useGallery(selectedCategory);

  const {
    data: categoriesResponse,
    isLoading: categoriesLoading,
  } = useGalleryCategories();

  // Normalize API responses
  const images = Array.isArray(galleryResponse?.data)
    ? galleryResponse.data
    : Array.isArray(galleryResponse)
      ? galleryResponse
      : [];

  const categories = Array.isArray(categoriesResponse?.data)
    ? categoriesResponse.data
    : Array.isArray(categoriesResponse)
      ? categoriesResponse
      : [];

  const allCategories = useMemo(
    () => ['All', ...categories.filter(Boolean)],
    [categories]
  );

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] : null;

  const handleCategorySelect = useCallback((category) => {
    setSelectedCategory(category === 'All' ? '' : category);
    setSelectedIndex(null);
  }, []);

  const openImage = useCallback((index) => {
    setSelectedIndex(index);
  }, []);

  const closeImage = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null || images.length === 0) return current;

      return (current - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null || images.length === 0) return current;

      return (current + 1) % images.length;
    });
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeImage();
      }

      if (event.key === 'ArrowLeft') {
        showPrevious();
      }

      if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeImage, showPrevious, showNext]);

  // Different image proportions for the masonry-style layout
  const imageShapes = [
    'aspect-[4/5]',
    'aspect-[5/4]',
    'aspect-square',
    'aspect-[3/4]',
    'aspect-[16/10]',
    'aspect-[4/5]',
    'aspect-[5/4]',
    'aspect-[3/4]',
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Page Header */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 text-center sm:px-8 sm:py-20 lg:py-24">

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700">
            Our Gallery
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Moments at Ohayo
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            A collection of our classes, events, cultural
            activities, student achievements, and everyday
            moments at Ohayo.
          </p>

          <div className="mt-8 flex items-center justify-center gap-8">
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {images.length}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Photos
              </p>
            </div>

            <div className="h-9 w-px bg-gray-200" />

            <div>
              <p className="text-2xl font-bold text-gray-900">
                {categories.length}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Categories
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10">

          {/* Gallery Heading */}
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-red-700">
                Explore our collection
              </span>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                Life through our lens
              </h2>
            </div>

            {!isLoading && !isError && (
              <p className="text-sm text-gray-500">
                {images.length} {images.length === 1 ? 'photo' : 'photos'}
              </p>
            )}
          </div>

          {/* Category Filters */}
          {!categoriesLoading && categories.length > 0 && (
            <div className="mb-9 flex flex-wrap gap-2">
              {allCategories.map((category) => {
                const active =
                  (!selectedCategory && category === 'All') ||
                  selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategorySelect(category)}
                    aria-pressed={active}
                    className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="mb-4 break-inside-avoid"
                >
                  <div
                    className={`animate-pulse rounded-xl bg-gray-100 ${
                      imageShapes[index % imageShapes.length]
                    }`}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {!isLoading && isError && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-gray-500">
                <GalleryIcon name="image" size={26} />
              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                Unable to load gallery
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Something went wrong while loading the photos.
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
              >
                <GalleryIcon name="refresh" size={17} />
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && images.length === 0 && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-gray-400">
                <GalleryIcon name="image" size={30} />
              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                No photos available
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                There are no gallery photos in this category yet.
                Please check back later.
              </p>
            </div>
          )}

          {/* Masonry Gallery */}
          {!isLoading && !isError && images.length > 0 && (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 xl:gap-5">

              {images.map((item, index) => (
                <button
                  key={item._id || item.id || index}
                  type="button"
                  onClick={() => openImage(index)}
                  aria-label={`Open ${item.title || `gallery photo ${index + 1}`}`}
                  className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-gray-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title || 'Ohayo gallery photo'}
                    loading="lazy"
                    className={`block w-full object-cover transition-transform duration-500 group-hover:scale-[1.035] ${
                      imageShapes[index % imageShapes.length]
                    }`}
                  />

                  {/* Hover Overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="w-full p-4">
                      {item.title && (
                        <p className="text-sm font-semibold text-white">
                          {item.title}
                        </p>
                      )}

                      {item.category && (
                        <p className="mt-1 text-xs text-white/80">
                          {item.category}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* View Icon */}
                  <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 opacity-0 shadow-sm transition group-hover:opacity-100">
                    <GalleryIcon name="image" size={17} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery viewer"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeImage();
            }
          }}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeImage}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-7 sm:top-7"
          >
            <GalleryIcon name="close" size={24} />
          </button>

          {/* Image Counter */}
          <div className="absolute left-4 top-5 z-20 text-sm font-medium text-white/80 sm:left-7 sm:top-8">
            {selectedIndex + 1} / {images.length}
          </div>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:left-6 sm:h-14 sm:w-14"
            >
              <GalleryIcon name="previous" size={27} />
            </button>
          )}

          {/* Main Image */}
          <div className="flex h-full w-full max-w-6xl flex-col items-center justify-center px-10 py-14 sm:px-16">
            <img
              key={selectedImage._id || selectedIndex}
              src={selectedImage.imageUrl}
              alt={selectedImage.title || 'Ohayo gallery photo'}
              className="max-h-[78vh] max-w-full rounded-md object-contain"
            />

            {(selectedImage.title || selectedImage.description) && (
              <div className="mt-4 max-w-2xl text-center">
                {selectedImage.title && (
                  <h3 className="text-base font-semibold text-white">
                    {selectedImage.title}
                  </h3>
                )}

                {selectedImage.description && (
                  <p className="mt-1 text-sm text-white/65">
                    {selectedImage.description}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:right-6 sm:h-14 sm:w-14"
            >
              <GalleryIcon name="next" size={27} />
            </button>
          )}

          {/* Bottom Navigation */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 text-xs text-white/60">
              <span>Use</span>
              <span className="rounded border border-white/20 px-2 py-1">
                ←
              </span>
              <span className="rounded border border-white/20 px-2 py-1">
                →
              </span>
              <span>to navigate</span>
            </div>
          )}
        </div>
      )}

    </main>
  );
});

Gallery.displayName = 'Gallery';

export default Gallery;
