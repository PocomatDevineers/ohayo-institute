import { Link } from 'react-router-dom'
import  Heading  from '../components/UI/Heading'
import  Paragraph  from '../components/UI/Paragraph'
import { Button } from '../components/UI/Button'
import { Icon } from '../components/UI/Icon'

export default function NotFound() {
  return (
    <section className="section min-h-[50vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <Heading as="h1" variant="default" size="4xl" className="mb-4">
          Page not found
        </Heading>
        <Paragraph variant="muted" size="lg" className="mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </Paragraph>
        <Link to="/">
          <Button variant="primary" iconEnd={<Icon name="arrowRight" size="sm" />}>
            Back to Homepage
          </Button>
        </Link>
      </div>
    </section>
  )
}