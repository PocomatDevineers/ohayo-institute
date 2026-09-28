import { galleryImages } from '../assets/index.js'
import './Gallery.css'

export default function Gallery() {
  return (
    <div className="gallery">
      <header className="gallery__banner">
        <h1>Gallery</h1>
      </header>

      <section className="section">
        <ul className="gallery__wall container">
          {galleryImages.map((src, index) => (
            <li className="gallery__item" key={src}>
              <img src={src} alt={`Ohayo Educational Institute ${index + 1}`} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

