import { useState, useRef, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { logo } from '../assets/index.js'
import { services } from '../data/services.js'
import TopBar from './TopBar.jsx'
import './Navbar.css'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Gallery', to: '/gallery' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdownRef = useRef(null)

  const closeAll = () => {
    setOpen(false)
    setServicesOpen(false)
  }

  // Click-only dropdown: close it on any click outside the dropdown itself.
  useEffect(() => {
    if (!servicesOpen) return

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [servicesOpen])

  return (
    <>
      <TopBar />
      <header className="nav">
        <div className="nav__inner container">
        <Link className="nav__brand" to="/" onClick={closeAll}>
          <img className="nav__logo" src={logo} alt="" width="65" height="65" />
          <span className="nav__name">Ohayo Educational Institute</span>
        </Link>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__toggle-bars" aria-hidden="true" />
          <span className="nav__toggle-label">{open ? 'Close menu' : 'Menu'}</span>
        </button>

        <nav
          id="primary-navigation"
          className={`nav__menu ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <ul className="nav__links">
            {LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
                  to={link.to}
                  onClick={closeAll}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}

            <li className="nav__dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="nav__link nav__dropdown-trigger"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
              >
                Services
                <svg className="nav__chevron" width="9" height="5" viewBox="0 0 9 5" aria-hidden="true">
                  <path d="M1 1l3.5 3L8 1" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                </svg>
              </button>

              <ul className={`nav__dropdown-menu ${servicesOpen ? 'is-open' : ''}`}>
                {services.map((service) => (
                  <li key={service.slug}>
                    <NavLink
                      className={({ isActive }) => `nav__dropdown-link${isActive ? ' is-active' : ''}`}
                      to={`/services/${service.slug}`}
                      onClick={closeAll}
                    >
                      {service.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <NavLink
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
                to="/contact"
                onClick={closeAll}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>

          <Link className="btn btn--primary nav__cta" to="/contact" onClick={closeAll}>
            Apply now
          </Link>
        </nav>
      </div>
    </header>
  </>
  )
}

