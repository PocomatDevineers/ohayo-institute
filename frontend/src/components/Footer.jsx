import { Link } from 'react-router-dom'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
} from 'lucide-react'
import {
  logoCircle,
  logoPocomat,
  logoPocomatDeviners,
} from '../assets/index.js'

const CONTACT = [
  {
    icon: MapPin,
    label: 'Our Location',
    text: 'Newroad, Pokhara-9, Kaski, Nepal',
  },
  {
    icon: Phone,
    label: 'Call Us',
    text: '061-543036, 9846037291',
    href: 'tel:+9779846037291',
  },
  {
    icon: Mail,
    label: 'Email Us',
    text: 'ohayoedu@gmail.com',
    href: 'mailto:ohayoedu@gmail.com',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    text: 'Sun–Fri: 7AM–5PM',
  },
]

const QUICK_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services/counseling' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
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
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://www.facebook.com/ohayolanguage',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    href: 'https://www.youtube.com',
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#F8F7F3] text-[#193746]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#E8D9B5]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="group mb-6 inline-flex items-center gap-3"
            >
              <img
                src={logoCircle}
                alt="Ohayo Educational Institute logo"
                width="54"
                height="54"
                className="h-13 w-13 rounded-full object-contain"
              />

              <div>
                <span className="block font-display text-xl font-bold tracking-tight text-[#193746] sm:text-2xl">
                  Ohayo
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A17B39]">
                  Educational Institute
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-[#647681]">
              Your journey to Japan begins with the right guidance.
              We help students build their language skills and prepare
              confidently for their future in Japan.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A45C]" />
              <span className="text-xs font-medium tracking-wide text-[#A17B39]">
                Learn. Prepare. Achieve.
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-[#193746]">
              Explore
            </h3>

            <ul className="space-y-4">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-[#647681] transition-colors duration-200 hover:text-[#A17B39]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#C9A45C] opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-[#193746]">
              Our Partners
            </h3>

            <div className="space-y-4">
              {PARTNERS.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#E7E3DA] bg-white/70 p-3 transition-all duration-300 hover:border-[#C9A45C]/50 hover:bg-white hover:shadow-sm"
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="h-9 w-12 shrink-0 object-contain"
                  />

                  <span className="text-xs font-medium text-[#526875] transition-colors group-hover:text-[#193746]">
                    {partner.name}
                  </span>

                  <ArrowRight
                    className="ml-auto h-3.5 w-3.5 text-[#A17B39] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                    strokeWidth={2}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.12em] text-[#193746]">
              Get in Touch
            </h3>

            <div className="space-y-4">
              {CONTACT.map((item) => {
                const ContactIcon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E7E3DA] bg-white text-[#A17B39]">
                      <ContactIcon className="h-4 w-4" strokeWidth={1.75} />
                    </div>

                    <div className="min-w-0 pt-0.5">
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#91A0A8]">
                        {item.label}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-words text-sm text-[#526875] transition-colors hover:text-[#A17B39]"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <p className="text-sm text-[#526875]">
                          {item.text}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Social links */}
            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#91A0A8]">
                Follow Our Journey
              </p>

              <div className="flex flex-wrap gap-2">
                {SOCIALS.map((social) => {
                  const SocialIcon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E3DA] bg-white text-[#526875] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A45C] hover:bg-[#193746] hover:text-white"
                    >
                      <SocialIcon className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E5E1D8] py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#82919A]">
            © {new Date().getFullYear()} Ohayo Educational Institute.
            All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-[#82919A]">
            <span>Made with care in</span>
            <span className="font-medium text-[#193746]">
              Pokhara, Nepal
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}