
import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { logo } from '../assets/index.js'
import { useServices } from '../hooks/queries/useInstituteQueries'
import TopBar from './TopBar.jsx'
import { Icon } from './UI/Icon.jsx'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Gallery', to: '/gallery' },
]

const normalizeServices = (data) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.data?.data)) return data.data.data
  return []
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const dropdownRef = useRef(null)
  const location = useLocation()

  const { data: servicesData } = useServices()
  const servicesList = normalizeServices(servicesData)

  const isServicesPage = location.pathname.startsWith('/services')

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!servicesOpen) return

    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setServicesOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [servicesOpen])

  const closeNavigation = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  const navLinkClass = ({ isActive }) =>
    `relative inline-flex items-center py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-[#A17B39]'
        : 'text-[#425B69] hover:text-[#A17B39]'
    }`

  return (
    <>
      <TopBar />

      <header className="sticky top-0 z-50 border-b border-[#EAE5DB] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeNavigation}
            className="group flex min-w-0 items-center gap-3"
          >
            <img
              src={logo}
              alt="Ohayo Educational Institute"
              className="h-12 w-12 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
            />

            <div className="min-w-0">
              <span className="block whitespace-nowrap font-display text-[17px] font-bold leading-tight tracking-tight text-[#193746] sm:text-xl">
                Ohayo
              </span>

              <span className="mt-1 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A17B39] sm:text-[10px]">
                Educational Institute
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-7 xl:gap-9">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={navLinkClass}
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}

                        {isActive && (
                          <span className="absolute -bottom-[26px] left-0 right-0 h-[2px] rounded-full bg-[#C9A45C]" />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}

              {/* Services dropdown */}
              <li className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((value) => !value)}
                  className={`relative inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                    isServicesPage || servicesOpen
                      ? 'text-[#A17B39]'
                      : 'text-[#425B69] hover:text-[#A17B39]'
                  }`}
                >
                  Services

                  <Icon
                    name="chevronDown"
                    size="xs"
                    className={`transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />

                  {(isServicesPage || servicesOpen) && (
                    <span className="absolute -bottom-[26px] left-0 right-0 h-[2px] rounded-full bg-[#C9A45C]" />
                  )}
                </button>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full mt-6 w-[310px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white p-3 shadow-[0_20px_60px_-20px_rgba(25,55,70,0.22)]">
                    <div className="rounded-xl bg-[#F8F7F3] px-4 py-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A17B39]">
                        What We Offer
                      </p>

                      <p className="mt-1.5 text-sm font-semibold text-[#193746]">
                        Services for your journey
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[#71818B]">
                        Language learning and guidance for your future in Japan.
                      </p>
                    </div>

                    <ul className="mt-2 space-y-1">
                      {servicesList.map((service) => (
                        <li key={service.slug}>
                          <NavLink
                            to={`/services/${service.slug}`}
                            onClick={closeNavigation}
                            className={({ isActive }) =>
                              `group flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors ${
                                isActive
                                  ? 'bg-[#F8F7F3] font-semibold text-[#A17B39]'
                                  : 'text-[#425B69] hover:bg-[#F8F7F3] hover:text-[#193746]'
                              }`
                            }
                          >
                            <span>
                              {service.title || service.name}
                            </span>

                            <Icon
                              name="arrowRight"
                              size="xs"
                              className="text-[#C9A45C] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                            />
                          </NavLink>
                        </li>
                      ))}

                      {servicesList.length === 0 && (
                        <li>
                          <Link
                            to="/services/counseling"
                            onClick={closeNavigation}
                            className="block rounded-xl px-4 py-3 text-sm text-[#425B69] transition-colors hover:bg-[#F8F7F3]"
                          >
                            Explore Our Services
                          </Link>
                        </li>
                      )}
                    </ul>

                    <div className="mt-2 border-t border-[#EAE5DB] px-4 pt-3">
                      <Link
                        to="/services/counseling"
                        onClick={closeNavigation}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#A17B39] hover:text-[#193746]"
                      >
                        View all services
                        <Icon name="arrowRight" size="xs" />
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className={navLinkClass}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden shrink-0 items-center gap-2 rounded-full bg-[#193746] px-5 py-3 text-[12px] font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244B5E] hover:shadow-md xl:inline-flex"
          >
            Book Counselling

            <Icon name="arrowRight" size="sm" className="text-[#D9B76E]" />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((value) => !value)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EAE5DB] bg-[#F8F7F3] text-[#193746] transition-colors hover:border-[#C9A45C] lg:hidden"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size="lg" />
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-[#EAE5DB] bg-white px-5 pb-6 pt-4 shadow-lg lg:hidden sm:px-8"
          >
            <nav aria-label="Mobile navigation">
              <ul className="space-y-1">
                {LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={closeNavigation}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#F8F7F3] text-[#A17B39]'
                            : 'text-[#425B69] hover:bg-[#F8F7F3]'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}

                <li>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((value) => !value)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                      isServicesPage
                        ? 'bg-[#F8F7F3] text-[#A17B39]'
                        : 'text-[#425B69] hover:bg-[#F8F7F3]'
                    }`}
                  >
                    Services

                    <Icon
                      name="chevronDown"
                      size="xs"
                      className={`transition-transform ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {servicesOpen && (
                    <ul className="ml-4 mt-1 space-y-1 border-l-2 border-[#E8D9B5] pl-3">
                      {servicesList.map((service) => (
                        <li key={service.slug}>
                          <NavLink
                            to={`/services/${service.slug}`}
                            onClick={closeNavigation}
                            className={({ isActive }) =>
                              `block rounded-lg px-3 py-3 text-sm transition-colors ${
                                isActive
                                  ? 'font-semibold text-[#A17B39]'
                                  : 'text-[#71818B] hover:bg-[#F8F7F3] hover:text-[#193746]'
                              }`
                            }
                          >
                            {service.title || service.name}
                          </NavLink>
                        </li>
                      ))}

                      {servicesList.length === 0 && (
                        <li>
                          <Link
                            to="/services/counseling"
                            onClick={closeNavigation}
                            className="block rounded-lg px-3 py-3 text-sm text-[#71818B] hover:bg-[#F8F7F3]"
                          >
                            Explore Our Services
                          </Link>
                        </li>
                      )}
                    </ul>
                  )}
                </li>

                <li>
                  <NavLink
                    to="/contact"
                    onClick={closeNavigation}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#F8F7F3] text-[#A17B39]'
                          : 'text-[#425B69] hover:bg-[#F8F7F3]'
                      }`
                    }
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>

              <Link
                to="/contact"
                onClick={closeNavigation}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#193746] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#244B5E]"
              >
                Book Counselling
                <Icon name="arrowRight" size="sm" className="text-[#D9B76E]" />
              </Link>

              <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-[#A0ADB4]">
                Your future in Japan starts here
              </p>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
