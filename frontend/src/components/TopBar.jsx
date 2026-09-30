import './TopBar.css'

function IconPhone() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  )
}

function IconMobile() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2.5" ry="2.5" />
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
    </svg>
  )
}

function IconLocation() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
    </svg>
  )
}

function IconMail() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}

function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 8.5V7c0-.7.4-.9.9-.9h1.6V3.8h-2.2c-2.4 0-3 1.8-3 3v1.7H9.2v2.8h1.6V20h3.2v-8.7h2.2l.3-2.8h-3z" />
    </svg>
  )
}

function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" />
    </svg>
  )
}

function IconYouTube() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner container">
        <div className="topbar__contacts">
          <a href="tel:061543036" className="topbar__item" title="Call Landline">
            <span className="topbar__icon">
              <IconPhone />
            </span>
            <span>061-543036</span>
          </a>

          <a href="tel:+9779846037291" className="topbar__item" title="Call Mobile">
            <span className="topbar__icon">
              <IconMobile />
            </span>
            <span>9846037291</span>
          </a>

          <a
            href="https://maps.google.com/?q=Ohayo+Educational+Institute+Newroad+Pokhara"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__item topbar__item--location"
            title="View on Google Maps"
          >
            <span className="topbar__icon">
              <IconLocation />
            </span>
            <span>Newroad, Pokhara-9, Kaski, Nepal</span>
          </a>

          <a href="mailto:ohayoedu@gmail.com" className="topbar__item" title="Send Email">
            <span className="topbar__icon">
              <IconMail />
            </span>
            <span>ohayoedu@gmail.com</span>
          </a>
        </div>

        <div className="topbar__socials" aria-label="Social media links">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__social topbar__social--facebook"
            aria-label="Facebook"
            title="Facebook"
          >
            <IconFacebook />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__social topbar__social--instagram"
            aria-label="Instagram"
            title="Instagram"
          >
            <IconInstagram />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar__social topbar__social--youtube"
            aria-label="YouTube"
            title="YouTube"
          >
            <IconYouTube />
          </a>
        </div>
      </div>
    </div>
  )
}
