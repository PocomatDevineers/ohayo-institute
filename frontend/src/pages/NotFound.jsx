import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section
      className="section"
      style={{ minHeight: '50vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}
    >
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '12px' }}>
          Page not found
        </h1>
        <p style={{ fontFamily: 'var(--font-display)', marginBottom: '24px' }}>
          The page you're looking for doesn't exist.
        </p>
        <Link className="btn btn--primary" to="/">
          Back to homepage
        </Link>
      </div>
    </section>
  )
}
