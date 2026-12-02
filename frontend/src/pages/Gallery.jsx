import { useState, useEffect } from 'react'
import { fetchGallery, fallbackGallery } from '../api/galleryApi.js'
import './Gallery.css'

const CATEGORIES = [
  'All',
  'Culture',
  'Language Class',
  'Achievements',
  'Campus',
  'Orientation',
  'General',
]

export default function Gallery() {
  const [images, setImages] = useState(fallbackGallery)
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    fetchGallery()
      .then((data) => {
        if (mounted && data && data.length > 0) {
          setImages(data)
        }
      })
      .catch((err) => {
        console.warn('Could not load dynamic gallery:', err)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  // Filter images based on activeCategory
  const filteredImages =
    activeCategory === 'All'
      ? images
      : images.filter(
          (item) =>
            (item.category || 'General').toLowerCase() ===
            activeCategory.toLowerCase()
        )

  return (
    <div className="gallery">
      <header className="gallery__banner">
        <h1>Gallery</h1>
      </header>

      {/* Category Filter Pills Matching Design */}
      <section className="gallery__filters-section">
        <div className="gallery__filters container">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                className={`gallery__filter-pill ${
                  isActive ? 'gallery__filter-pill--active' : ''
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </section>

      <section className="section gallery__content">
        {filteredImages.length === 0 ? (
          <div className="gallery__empty container">
            <p>No photos available in "{activeCategory}".</p>
          </div>
        ) : (
          <ul className="gallery__wall container">
            {filteredImages.map((item, index) => {
              const src = item.imageUrl || item.src || item
              const title =
                item.title || `Ohayo Educational Institute ${index + 1}`
              const key = item._id || src || index

              return (
                <li className="gallery__item" key={key} title={title}>
                  <img
                    src={src}
                    alt={title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  {item.category && item.category !== 'General' && (
                    <span className="gallery__item-badge">{item.category}</span>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
