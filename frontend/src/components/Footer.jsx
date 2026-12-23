import { Link } from 'react-router-dom'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { Icon } from './UI/Icon.jsx'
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
    icon: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/ohayolanguage',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com',
  },
  {
    icon: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com',
  },
]

const CONTRIBUTORS = [
  { name: 'Riyaz Shrestha', initials: 'RS' },
  { name: 'Manoj Sunar', initials: 'MS' },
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
            <div className="mt-6">
              <p className="text-xs font-medium tracking-wide text-[#A17B39]">
                Built with a shared vision
              </p>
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

            {/* Social links — still using Icon component */}
            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#91A0A8]">
                Follow Our Journey
              </p>

              <div className="flex flex-wrap gap-2">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E3DA] bg-white text-[#526875] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A45C] hover:bg-[#193746] hover:text-white"
                  >
                    <Icon name={social.icon} size="sm" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contributors */}
        <div className="-mx-5 mb-6 rounded-3xl border-t border-[#E5E1D8] bg-[#F8F7F3] px-6 py-8 text-[#193746] sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 lg:py-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <div className="mb-4 flex items-center gap-3 text-[#E9B565]">
                <Sparkles className="h-6 w-6" fill="currentColor" strokeWidth={1.5} />
                <p className="text-xs font-bold uppercase tracking-[0.28em]">
                  Crafted with care
                </p>
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Meet the contributors
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#647681] sm:text-base">
                Made with dedication, creativity and a shared vision
                for nurturing the next generation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {CONTRIBUTORS.map((contributor) => (
                <div
                  key={contributor.name}
                  className="flex items-center gap-4 rounded-2xl border border-[#E7E3DA] bg-white/70 px-4 py-4 shadow-sm"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#193746] text-base font-bold text-white">
                    {contributor.initials}
                  </div>
                  <p className="text-sm font-bold text-[#193746] sm:text-base">
                    {contributor.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#E5E1D8] pt-5 text-xs text-[#82919A] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Ohayo Educational Institute.
              All rights reserved.
            </p>
            <p>
              Made with care in <span className="font-medium text-[#193746]">Pokhara, Nepal</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}