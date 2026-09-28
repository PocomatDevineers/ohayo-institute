import { useState } from 'react'
import {
  iconInstagram,
  iconFacebook,
  iconTwitter,
  iconTiktok,
  contactIconPhoneSmall,
  contactIconEmailSmall,
  contactIconLocationSmall,
  contactIconClockSmall,
} from '../assets/index.js'
import { services } from '../data/services.js'
import { submitContactForm } from '../api/contactApi.js'
import './Contact.css'

const SOCIALS = [
  { icon: iconFacebook, label: 'Facebook', href: '#facebook' },
  { icon: iconInstagram, label: 'Instagram', href: '#instagram' },
  { icon: iconTwitter, label: 'Twitter', href: '#twitter' },
  { icon: iconTiktok, label: 'TikTok', href: '#tiktok' },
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    setResponseMsg('')

    try {
      const res = await submitContactForm(form)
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
              src="https://www.google.com/maps?6XFP+4X Pokhara, Gandaki Province"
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
                <a href={s.href} aria-label={s.label}>
                  <img src={s.icon} alt="" />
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
              <input type="tel" value={form.phone} onChange={update('phone')} />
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

            <button
              type="submit"
              className="contact__submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Submitting Inquiry...' : 'Submit and Apply'}
            </button>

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

