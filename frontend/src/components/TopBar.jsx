
import { Icon } from './UI/Icon.jsx'

const CONTACTS = [
  {
    icon: 'phone',
    label: '061-543036',
    href: 'tel:+97761543036',
  },
  {
    icon: 'smartphone',
    label: '9846037291',
    href: 'tel:+9779846037291',
  },
  {
    icon: 'mail',
    label: 'ohayoedu@gmail.com',
    href: 'mailto:ohayoedu@gmail.com',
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

export default function TopBar() {
  return (
    <div className="relative z-[51] w-full border-b border-white/15 premium-button--primary text-white">
      <div className="mx-auto flex min-h-9 w-full max-w-7xl items-center justify-between gap-2 px-3 py-1 sm:px-6 lg:px-8 xl:px-10">

        {/* Contact information */}
        <div className="flex min-w-0 flex-1 items-center gap-x-3 sm:gap-x-5 lg:gap-x-6">

          {CONTACTS.map((contact) => (
            <a
              key={contact.href}
              href={contact.href}
              className={`group inline-flex min-w-0 shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium tracking-wide text-white transition-colors hover:text-[#C9A45C] sm:text-xs ${
                contact.icon === 'mail' ? 'hidden sm:inline-flex' : ''
              }`}
            >
              <Icon
                name={contact.icon}
                size="xs"
                className="shrink-0 text-white transition-colors group-hover:text-[#C9A45C]"
              />

              <span>{contact.label}</span>
            </a>
          ))}

        </div>

        {/* Location and social links */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">

          {/* Location */}
          <a
            href="https://maps.google.com/?q=Ohayo+Educational+Institute+Newroad+Pokhara"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-medium text-white transition-colors hover:text-[#C9A45C] lg:inline-flex"
          >
            <Icon
              name="mapPin"
              size="xs"
              className="text-white"
            />

           Newroad, Pokhara-9, Kaski, Nepal
          </a>

          <span className="hidden h-4 w-px bg-white/30 lg:block" />

          {/* Social links */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/15 hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <Icon
                  name={social.icon}
                  size="sm"
                  className="text-white"
                />
              </a>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
