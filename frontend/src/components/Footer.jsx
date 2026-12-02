import { Link } from 'react-router-dom'
import {
  logoCircle,
  logoPocomat,
  logoPocomatDeviners,
} from '../assets/index.js'
import './Footer.css'

function IconAddressColor() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        fill="#EF4444"
      />
      <circle cx="12" cy="9" r="3" fill="#ffffff" />
    </svg>
  )
}

function IconPhoneColor() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#10B981" />
      <path
        d="M8.2 10.3c.7 1.4 1.9 2.6 3.3 3.3l1.1-1.1c.1-.1.3-.2.5-.1.6.2 1.2.3 1.9.3.3 0 .5.2.5.5v1.8c0 .3-.2.5-.5.5C10 15.5 6.5 12 6.5 7.5c0-.3.2-.5.5-.5H8.8c.3 0 .5.2.5.5 0 .7.1 1.3.3 1.9 0 .2 0 .4-.1.5l-1.3 1.4z"
        fill="#ffffff"
      />
    </svg>
  )
}

function IconMailColor() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#0EA5E9" />
      <path
        d="M6.5 8.5C6.5 7.7 7.2 7 8 7h8c.8 0 1.5.7 1.5 1.5v7c0 .8-.7 1.5-1.5 1.5H8c-.8 0-1.5-.7-1.5-1.5v-7z"
        fill="#ffffff"
      />
      <path
        d="M7 8l5 4 5-4"
        stroke="#0EA5E9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconClockColor() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#F59E0B" />
      <circle cx="12" cy="12" r="7.5" fill="#ffffff" />
      <polyline
        points="12,8 12,12 14.5,13.5"
        stroke="#F59E0B"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconInstagramColor() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="footerIgGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#footerIgGrad)" />
      <circle cx="12" cy="12" r="4.2" stroke="#ffffff" strokeWidth="1.8" fill="none" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="#ffffff" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" stroke="#ffffff" strokeWidth="1.8" fill="none" />
    </svg>
  )
}

function IconFacebookColor() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        d="M13.5 8.5V7c0-.7.4-.9.9-.9h1.6V3.8h-2.2c-2.4 0-3 1.8-3 3v1.7H9.2v2.8h1.6V20h3.2v-8.7h2.2l.3-2.8h-3z"
        fill="#ffffff"
      />
    </svg>
  )
}

function IconTiktokColor() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function IconTwitterColor() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1DA1F2" />
      <path
        d="M17.5 8.6c-.4.2-.9.3-1.3.4.5-.3.9-.7 1.1-1.3-.5.3-1 .5-1.5.6-.4-.5-1.1-.8-1.8-.8-1.4 0-2.5 1.1-2.5 2.5 0 .2 0 .4.1.6-2-.1-3.9-1.1-5.1-2.6-.2.4-.3.8-.3 1.2 0 .9.4 1.6 1.1 2.1-.4 0-.8-.1-1.1-.3v.1c0 1.2.9 2.2 2 2.4-.2.1-.4.1-.6.1-.2 0-.3 0-.5-.1.3 1 1.3 1.8 2.4 1.8-.9.7-2 1.1-3.2 1.1-.2 0-.4 0-.6 0 1.1.7 2.5 1.1 3.9 1.1 4.7 0 7.3-3.9 7.3-7.3v-.3c.5-.4.9-.8 1.3-1.3z"
        fill="#ffffff"
      />
    </svg>
  )
}

const CONTACT = [
  { icon: <IconAddressColor />, text: 'Newroad, Pokhara-7, Kaski' },
  { icon: <IconPhoneColor />, text: '061-543036, 9846037291', href: 'tel:+9779846037291' },
  { icon: <IconMailColor />, text: 'ohayoedu@gmail.com', href: 'mailto:ohayoedu@gmail.com' },
  { icon: <IconClockColor />, text: 'Sun–Fri: 7AM–5PM' },
]

const QUICK_LINKS = [
  { label: 'Contact us', to: '/contact' },
  { label: 'About us', to: '/about' },
  { label: 'Services', to: '/services/counseling' },
  { label: 'Gallery', to: '/gallery' },
]

const PARTNERS = [
  {
    name: 'Pocomat',
    logo: logoPocomat,
    href: 'https://pocomat.com/computeracademy-home',
  },
  {
    name: 'Pocomat Devineers',
    logo: logoPocomatDeviners,
    href: 'https://pocomat.com/pocomatdevineers-home',
  },
]

const SOCIALS = [
  { icon: <IconInstagramColor />, label: 'Instagram', href: '#instagram' },
  { icon: <IconFacebookColor />, label: 'Facebook', href: '#facebook' },
  { icon: <IconTiktokColor />, label: 'TikTok', href: '#tiktok' },
  { icon: <IconTwitterColor />, label: 'Twitter', href: '#twitter' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__head">
          <Link className="footer__brand" to="/">
            <img className="footer__logo" src={logoCircle} alt="Ohayo Educational Institute" width="50" height="50" />
            <span>Ohayo Educational Institute</span>
          </Link>
          <h2 className="footer__heading">Quick links</h2>
          <h2 className="footer__heading">Partner with</h2>
          <h2 className="footer__heading">Connect with us</h2>
        </div>

        <hr className="footer__rule" />

        <div className="footer__columns">
          <ul className="footer__contact">
            {CONTACT.map((item) => (
              <li key={item.text}>
                <span className="footer__icon-wrapper">{item.icon}</span>
                {item.href ? <a href={item.href}>{item.text}</a> : <span>{item.text}</span>}
              </li>
            ))}
          </ul>

          <ul className="footer__links">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <ul className="footer__partners">
            {PARTNERS.map((partner) => (
              <li key={partner.name}>
                <a
                  className="footer__partner-item"
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="footer__partner-logo"
                    src={partner.logo}
                    alt={partner.name}
                  />
                  <span>{partner.name}</span>
                </a>
              </li>
            ))}
          </ul>

          <ul className="footer__socials">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a href={social.href}>
                  <span className="footer__icon-wrapper footer__icon-wrapper--social">{social.icon}</span>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="footer__copyright">
          @ 2026 ohayo.edu.np-All rights reserved.
          <span style={{ margin: '0 8px', opacity: 0.5 }}></span>
        </p>
      </div>
    </footer>
  )
}
