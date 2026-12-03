import { useState } from 'react'
import {
  contactIconPhoneSmall,
  contactIconEmailSmall,
  contactIconLocationSmall,
  contactIconClockSmall,
} from '../assets/index.js'
import { services } from '../data/services.js'
import { submitContactForm } from '../api/contactApi.js'
import './Contact.css'
import Button from '../components/UI/Button.jsx'

function IconFacebookColor() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        d="M13.5 8.5V7c0-.7.4-.9.9-.9h1.6V3.8h-2.2c-2.4 0-3 1.8-3 3v1.7H9.2v2.8h1.6V20h3.2v-8.7h2.2l.3-2.8h-3z"
        fill="#ffffff"
      />
    </svg>
  )
}

function IconInstagramColor() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="contactIgGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#contactIgGrad)" />
      <circle cx="12" cy="12" r="4.2" stroke="#ffffff" strokeWidth="1.8" fill="none" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="#ffffff" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" stroke="#ffffff" strokeWidth="1.8" fill="none" />
    </svg>
  )
}

function IconTwitterColor() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1DA1F2" />
      <path
        d="M17.5 8.6c-.4.2-.9.3-1.3.4.5-.3.9-.7 1.1-1.3-.5.3-1 .5-1.5.6-.4-.5-1.1-.8-1.8-.8-1.4 0-2.5 1.1-2.5 2.5 0 .2 0 .4.1.6-2-.1-3.9-1.1-5.1-2.6-.2.4-.3.8-.3 1.2 0 .9.4 1.6 1.1 2.1-.4 0-.8-.1-1.1-.3v.1c0 1.2.9 2.2 2 2.4-.2.1-.4.1-.6.1-.2 0-.3 0-.5-.1.3 1 1.3 1.8 2.4 1.8-.9.7-2 1.1-3.2 1.1-.2 0-.4 0-.6 0 1.1.7 2.5 1.1 3.9 1.1 4.7 0 7.3-3.9 7.3-7.3v-.3c.5-.4.9-.8 1.3-1.3z"
        fill="#ffffff"
      />
    </svg>
  )
}

function IconTiktokColor() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#010101" />
      <path
        d="M16.5 8.2c-.9-.6-1.5-1.5-1.6-2.6h-2.4v9.6c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-1.2 1-2.2 2.2-2.2.3 0 .5 0 .7.1V10.7c-.2 0-.5-.1-.7-.1-2.5 0-4.6 2.1-4.6 4.6s2.1 4.6 4.6 4.6 4.6-2.1 4.6-4.6V10c1 .7 2.1 1.1 3.4 1.1V8.7c-.6 0-1.2-.2-1.8-.5z"
        fill="#ffffff"
      />
      <path
        d="M15.8 7.8c-.8-.5-1.3-1.3-1.4-2.2h-.5v.5c.1.9.6 1.7 1.4 2.2.2.1.3.2.5.3v-.8z"
        fill="#25F4EE"
      />
      <path
        d="M12.5 15.2c0 1.2-1 2.2-2.2 2.2-.4 0-.8-.1-1.1-.3.3.8 1.1 1.4 2 1.4 1.2 0 2.2-1 2.2-2.2V9.6h-.9v5.6z"
        fill="#FE2C55"
      />
    </svg>
  )
}

const SOCIALS = [
  {
    icon: <IconFacebookColor />,
    label: 'Facebook',
    href: '#facebook',
    color: '#1877F2',
    shadow: 'rgba(24, 119, 242, 0.35)',
  },
  {
    icon: <IconInstagramColor />,
    label: 'Instagram',
    href: '#instagram',
    color: '#d6249f',
    shadow: 'rgba(214, 36, 159, 0.35)',
  },
  {
    icon: <IconTwitterColor />,
    label: 'Twitter',
    href: '#twitter',
    color: '#1DA1F2',
    shadow: 'rgba(29, 161, 242, 0.35)',
  },
  {
    icon: <IconTiktokColor />,
    label: 'TikTok',
    href: '#tiktok',
    color: '#010101',
    shadow: 'rgba(1, 1, 1, 0.35)',
  },
]

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  topic: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [responseMsg, setResponseMsg] = useState('')

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const updatePhone = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
    setForm((f) => ({ ...f, phone: digits }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    setResponseMsg('')

    const phoneDigits = String(form.phone || '').replace(/\D/g, '')
    if (phoneDigits.length !== 10) {
      setStatus('error')
      setResponseMsg('Phone number must be exactly 10 digits.')
      return
    }

    try {
      const res = await submitContactForm({ ...form, phone: phoneDigits })
      setStatus('success')
      setResponseMsg(res.message || 'Thanks! Your inquiry has been submitted successfully.')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setResponseMsg(err.message || 'Failed to submit inquiry. Please try again.')
    }
  }

  return (
    <div className="contact">
      <section className="contact__hero">
        <div className="container contact__hero-grid">
          <div className="contact__hero-copy">
            <h1>Get In Touch With Our Professionals</h1>
            <p>
              For further inquiries you can visit our office. We are located at Newroad-9,
              Pokhara, Kaski, Nepal. You can also find us on Google Maps.
            </p>
          </div>
          <div className="contact__map">
            <iframe
              title="Ohayo Educational Institute location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.4877763888844!2d83.98486067527331!3d28.22287107589132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595203ad8c1fb%3A0x7ae9728b3ec2d2c8!2sOhayo%20Educational%20Institute%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1796025917749!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="contact__social section">
        <div className="container contact__social-inner">
          <h2>Connect With Us</h2>
          <p>Follow us on social media for updates and tips to fulfill your dream of studying abroad.</p>
          <ul className="contact__social-list">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="contact__social-link"
                  style={{
                    '--social-color': s.color,
                    '--social-shadow': s.shadow,
                  }}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="contact__main section section--slate">
        <div className="container contact__main-grid">
          <div className="contact__info">
            <div className="contact__info-header">
              <h2>Contact Information</h2>
              <p className="contact__info-desc">
                Have questions about Japanese courses, documentation, or student visas? Reach out to our advisors or visit our institute in Pokhara.
              </p>
            </div>

            <div className="contact__info-list">
              <div className="contact__info-row">
                <img className="contact__info-icon" src={contactIconPhoneSmall} alt="" />
                <div>
                  <p className="contact__info-label">Contact Number</p>
                  <p><a href="tel:061543036">061-543036</a></p>
                  <p><a href="tel:+9779846037291">+977-9846037291</a></p>
                </div>
              </div>

              <div className="contact__info-row">
                <img className="contact__info-icon" src={contactIconEmailSmall} alt="" />
                <div>
                  <p className="contact__info-label">Email</p>
                  <p><a href="mailto:ohayoedu@gmail.com">ohayoedu@gmail.com</a></p>
                </div>
              </div>

              <div className="contact__info-row">
                <img className="contact__info-icon" src={contactIconLocationSmall} alt="" />
                <div>
                  <p className="contact__info-label">Address</p>
                  <p>Newroad-9, Pokhara, Kaski, Nepal</p>
                </div>
              </div>

              <div className="contact__info-row">
                <img className="contact__info-icon" src={contactIconClockSmall} alt="" />
                <div>
                  <p className="contact__info-label">Opening hours</p>
                  <p>Sunday – Friday: 7:00 AM – 5:00 PM</p>
                </div>
              </div>
            </div>

            <div className="contact__info-card">
              <p className="contact__info-card-title">💡 Free Academic Counseling</p>
              <p className="contact__info-card-text">
                Your first counseling session is 100% free. Walk-ins are always welcome during office hours!
              </p>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <h2>Send us a Message</h2>

            <div className="contact__form-row">
              <label>
                First Name
                <input 
                  type="text"
                  required
                  value={form.firstName}
                  onChange={update('firstName')}
                />
              </label>
              <label>
                Last Name
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={update('lastName')}
                />
              </label>
            </div>

            <label>
              Email
              <input type="email" required value={form.email} onChange={update('email')} />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                inputMode="numeric"
                required
                minLength={10}
                maxLength={10}
                pattern="[0-9]{10}"
                title="Phone number must be valid"
                value={form.phone}
                onChange={updatePhone}
              />
            </label>

            <label>
              What would you like to know about?
              <select value={form.topic} onChange={update('topic')} required>
                <option value="" disabled>
                  Select an option
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Something else">Something else</option>
              </select>
            </label>

            <label>
              Message
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={update('message')}
              />
            </label>

            <Button
              type="submit"
              className="contact__submit"
              disabled={status === 'submitting'}
              
            >
              {status === 'submitting' ? 'Submitting Inquiry...' : 'Submit and Apply'}
            </Button>

            {status === 'success' && (
              <p className="contact__success" role="status">
                {responseMsg || 'Thanks! Your inquiry has been sent to the Ohayo team.'}
              </p>
            )}

            {status === 'error' && (
              <p className="contact__error" role="alert">
                {responseMsg || 'An error occurred while sending your message. Please try again.'}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  )
}

