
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

  const location = useLocation()

  const dropdownRef = useRef(null)
  const mobileNavRef = useRef(null)
  const menuButtonRef = useRef(null)

  const { data: servicesData } = useServices()
  const servicesList = normalizeServices(servicesData)

  const isServicesPage = location.pathname.startsWith('/services')

  const closeNavigation = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  // Close navigation when route changes.
  useEffect(() => {
    closeNavigation()
  }, [location.pathname])

  // Handle outside clicks and Escape key.
  useEffect(() => {
    if (!menuOpen && !servicesOpen) return

    const handleOutsideClick = (event) => {
      const target = event.target

      if (
        dropdownRef.current?.contains(target) ||
        mobileNavRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return
      }

      setServicesOpen(false)
      setMenuOpen(false)
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeNavigation()
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen, servicesOpen])

  const navLinkClass = ({ isActive }) =>
    `relative inline-flex items-center py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-[#A17B39]'
        : 'text-[#425B69] hover:text-[#A17B39]'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-[#F8F7F3] text-[#A17B39]'
        : 'text-[#425B69] hover:bg-[#F8F7F3]'
    }`

  return (
    <>
      <TopBar />

      <header className="sticky top-0 z-50 w-full border-b border-[#EAE5DB] bg-white/95 backdrop-blur-xl">

        {/* Main navbar */}
        <div className="mx-auto flex h-[70px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8 xl:px-10">

          {/* Brand */}
          <Link
            to="/"
            onClick={closeNavigation}
            className="group flex min-w-0 shrink items-center gap-2 sm:gap-3"
          >
            <img
              src={logo}
              alt="Ohayo Educational Institute"
              className="h-10 w-10 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
            />

            <div className="min-w-0">
              <span className="block whitespace-nowrap font-display text-base font-bold leading-tight tracking-tight text-[#193746] sm:text-lg lg:text-xl">
                Ohayo
              </span>

              <span className="mt-1 block whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.12em] text-[#A17B39] sm:text-[9px] sm:tracking-[0.16em]">
                Educational Institute
              </span>
            </div>
          </Link>

          {/* Desktop navigation - XL screens and above */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:block"
          >
            <ul className="flex items-center gap-5 2xl:gap-7">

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
                          <span className="absolute -bottom-[25px] left-0 right-0 h-[2px] rounded-full bg-[#C9A45C]" />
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
                  className={`relative inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold tracking-wide transition-colors ${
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
                    <span className="absolute -bottom-[25px] left-0 right-0 h-[2px] rounded-full bg-[#C9A45C]" />
                  )}
                </button>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full mt-4 w-[min(310px,90vw)] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white p-3 shadow-[0_20px_60px_-20px_rgba(25,55,70,0.22)]">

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

                    <ul className="mt-2 max-h-[50vh] space-y-1 overflow-y-auto">
                      {servicesList.map((service) => (
                        <li key={service.slug}>
                          <NavLink
                            to={`/services/${service.slug}`}
                            onClick={closeNavigation}
                            className={({ isActive }) =>
                              `group flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                                isActive
                                  ? 'bg-[#F8F7F3] font-semibold text-[#A17B39]'
                                  : 'text-[#425B69] hover:bg-[#F8F7F3] hover:text-[#193746]'
                              }`
                            }
                          >
                            <span className="min-w-0">
                              {service.title || service.name}
                            </span>

                            <Icon
                              name="arrowRight"
                              size="xs"
                              className="shrink-0 text-[#C9A45C] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                            />
                          </NavLink>
                        </li>
                      ))}

                      {servicesList.length === 0 && (
                        <li>
                          <Link
                            to="/services/counseling"
                            onClick={closeNavigation}
                            className="block rounded-xl px-4 py-3 text-sm text-[#425B69] hover:bg-[#F8F7F3]"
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

          {/* Desktop CTA - large desktop screens */}
          <Link
            to="/contact"
            onClick={closeNavigation}
            className="premium-button premium-button--primary hidden 2xl:inline-flex"
          >
            Book Counselling
            <Icon
              name="arrowRight"
              size="sm"
              className="text-[#D9B76E]"
            />
          </Link>

          {/* Mobile / Tablet menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMenuOpen((value) => !value)
              setServicesOpen(false)
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAE5DB] bg-[#F8F7F3] text-[#193746] transition-colors hover:border-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] xl:hidden sm:h-11 sm:w-11"
          >
            <Icon
              name={menuOpen ? 'close' : 'menu'}
              size="lg"
            />
          </button>
        </div>

        {/* Mobile / Tablet navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            ref={mobileNavRef}
            className="max-h-[calc(100dvh-70px)] overflow-y-auto overscroll-contain border-t border-[#EAE5DB] bg-white px-4 pb-6 pt-4 shadow-lg sm:px-6 xl:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="mx-auto max-w-2xl space-y-1">

                {LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={closeNavigation}
                      className={mobileLinkClass}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}

                {/* Mobile services */}
                <li>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((value) => !value)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isServicesPage || servicesOpen
                        ? 'bg-[#F8F7F3] text-[#A17B39]'
                        : 'text-[#425B69] hover:bg-[#F8F7F3]'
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
                                  ? 'bg-[#F8F7F3] font-semibold text-[#A17B39]'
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

                      <li>
                        <Link
                          to="/services/counseling"
                          onClick={closeNavigation}
                          className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#A17B39] hover:bg-[#F8F7F3]"
                        >
                          View all services
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                <li>
                  <NavLink
                    to="/contact"
                    onClick={closeNavigation}
                    className={mobileLinkClass}
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>

              {/* Mobile CTA */}
              <div className="mx-auto mt-5 max-w-2xl">
                <Link
                  to="/contact"
                  onClick={closeNavigation}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#193746] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#244B5E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2"
                >
                  Book Counselling

                  <Icon
                    name="arrowRight"
                    size="sm"
                    className="text-[#D9B76E]"
                  />
                </Link>

                <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-[#A0ADB4]">
                  Your future in Japan starts here
                </p>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
