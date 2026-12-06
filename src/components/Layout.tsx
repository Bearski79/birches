import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useId, useRef, useState } from 'react'
import { isBannerActive } from '../content/sanity'
import { useSiteContent } from '../content/SiteContent'
import { openDays } from '../content/hours'
import AlertBanner from './AlertBanner'
import PageMeta from './PageMeta'
import SocialLinks from './SocialLinks'
import StructuredData from './StructuredData'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/events', label: 'Events' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const { settings } = useSiteContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const showBanner = isBannerActive(settings.banner)
  const navMenuId = useId()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleRef = useRef<HTMLButtonElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)
  const focusMainPending = useRef(false)

  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    focusMainPending.current = true
  }, [pathname])

  // <main> is inert while the menu is open, so move focus only once it has closed.
  useEffect(() => {
    if (open || !focusMainPending.current) return
    focusMainPending.current = false
    mainRef.current?.focus({ preventScroll: true })
  }, [open, pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return () => {
      document.body.style.overflow = ''
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open
  // Only the main pages open with a dark photo behind the header.
  const light = !links.some((link) => link.to === pathname)

  return (
    <div className={`site${showBanner ? ' has-banner' : ''}`}>
      <PageMeta pathname={pathname} />
      <StructuredData />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AlertBanner />
      <header className={`nav${solid ? ' is-solid' : ''}${light ? ' is-light' : ''}${open ? ' is-open' : ''}`}>
        <div className="nav-inner">
          <NavLink to="/" className="nav-brand" aria-label="Birches home">
            <img
              className="nav-brand-img nav-brand-img--light"
              src="/logos/birches-logo-nav-light.webp"
              alt="Birches"
              width={720}
              height={147}
            />
            <img
              className="nav-brand-img nav-brand-img--dark"
              src="/logos/birches-logo-nav.webp"
              alt="Birches"
              width={720}
              height={147}
            />
          </NavLink>

          <a
            className="nav-call"
            href={`tel:${settings.phoneTel}`}
            aria-label={`Call ${settings.phoneDisplay}`}
          >
            Call
          </a>

          <button
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={navMenuId}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className="nav-links" id={navMenuId}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main className="site-main" id="main" tabIndex={-1} ref={mainRef} inert={open}>
        <Outlet />
      </main>

      <footer className="footer" inert={open}>
        <div className="footer-inner">
          <div>
            <div className="footer-brand">Birches</div>
            <p className="footer-meta" style={{ marginTop: '0.5rem' }}>
              Mount Mee, Queensland
            </p>
            <SocialLinks className="footer-socials" />
          </div>
          <div className="footer-meta">
            <p>
              <a href={`tel:${settings.phoneTel}`}>{settings.phoneDisplay}</a>
            </p>
            <p>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
            <p>
              {settings.addressLine1}, {settings.addressLine2}
            </p>
            {settings.hashtag ? (
              <p className="footer-hashtag">
                Tag your photos <span>{settings.hashtag}</span>
              </p>
            ) : null}
          </div>
        </div>
        <div className="footer-bottom">
          Open {openDays(settings.hours)}. Fully licensed, no BYO.{' '}
          <Link className="footer-privacy" to="/privacy">
            Privacy
          </Link>
        </div>
      </footer>
    </div>
  )
}
