import { Link } from 'react-router-dom'
import {
  logo,
  iconAddress,
  iconPhone,
  iconMail,
  iconClock,
  iconInstagram,
  iconFacebook,
  iconTiktok,
  iconTwitter,
} from '../assets/index.js'
import './Footer.css'

const CONTACT = [
  { icon: iconAddress, text: 'Newroad, Pokhara-7, Kaski' },
  { icon: iconPhone, text: '061-543036, 9846037291', href: 'tel:+9779846037291' },
  { icon: iconMail, text: 'ohayoedu@gmail.com', href: 'mailto:ohayoedu@gmail.com' },
  { icon: iconClock, text: 'Sunâ€“Fri: 7AMâ€“5PM' },
]

const QUICK_LINKS = [
  { label: 'Contact us', to: '/contact' },
  { label: 'About us', to: '/about' },
  { label: 'Services', to: '/services/counseling' },
  { label: 'Gallery', to: '/gallery' },
]

const Partner = [
  {label:'Pocomat Deveniers'}
]
const SOCIALS = [
  { icon: iconInstagram, label: 'Instagram', href: '#instagram' },
  { icon: iconFacebook, label: 'Facebook', href: '#facebook' },
  { icon: iconTiktok, label: 'TikTok', href: '#tiktok' },
  { icon: iconTwitter, label: 'Twitter', href: '#twitter' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__head">
          <Link className="footer__brand" to="/">
            <img className="footer__logo" src={logo} alt="" width="50" height="50" />
            <span>Ohayo Educational Institute</span>
          </Link>
          <h2 className="footer__heading">Quick links</h2>
          <h2 className="footer__heading">Connect with us</h2>
        </div>

        <hr className="footer__rule" />

        <div className="footer__columns">
          <ul className="footer__contact">
            {CONTACT.map((item) => (
              <li key={item.text}>
                <img src={item.icon} alt="" />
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

          <ul className="footer__socials">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a href={social.href}>
                  <img src={social.icon} alt="" />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="footer__copyright">@ 2026 ohayo.edu.np-All rights reserved.</p>
      </div>
    </footer>
  )
}

