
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
    href: 'https://www.facebook.com',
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
    <div className=" border-[#EAE5DB] bg-[#F8F7F3]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 sm:px-8 lg:px-10">
        {/* Contact information */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {CONTACTS.map((contact) => (
            <a
              key={contact.href}
              href={contact.href}
              className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-[#657783] transition-colors hover:text-[#A17B39] sm:text-xs"
            >
              <Icon
                name={contact.icon}
                size="xs"
                className="text-[#B18A45] transition-colors group-hover:text-[#193746]"
              />

              <span>{contact.label}</span>
            </a>
          ))}
        </div>

        {/* Location and social links */}
        <div className="flex items-center gap-4">
          <a
            href="https://maps.google.com/?q=Ohayo+Educational+Institute+Newroad+Pokhara"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-xs font-medium text-[#657783] transition-colors hover:text-[#A17B39] md:inline-flex"
          >
            <Icon name="mapPin" size="xs" className="text-[#B18A45]" />
            Pokhara, Nepal
          </a>

          <span className="hidden h-4 w-px bg-[#DED8CC] sm:block" />

          <div className="flex items-center gap-1">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#71818B] transition-all duration-200 hover:bg-[#193746] hover:text-white"
              >
                <Icon name={social.icon} size="xs" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
