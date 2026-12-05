import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useId, useState } from 'react'
import { isBannerActive } from '../content/sanity'
import { useSiteContent } from '../content/SiteContent'
import AlertBanner from './AlertBanner'
import SocialLinks from './SocialLinks'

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
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <div className={`site${showBanner ? ' has-banner' : ''}`}>
      <AlertBanner />
      <header className={`nav${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
        <div className="nav-inner">
          <NavLink to="/" className="nav-brand" aria-label="Birches home">
            <img
              className="nav-brand-img nav-brand-img--light"
              src="/logos/birches-logo-nav-light.png"
              alt="Birches"
            />
            <img
              className="nav-brand-img nav-brand-img--dark"
              src="/logos/birches-logo-nav.png"
              alt="Birches"
            />
            {isHome ? <h1 className="visually-hidden">Birches Restaurant</h1> : null}
          </NavLink>

          <button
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

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="footer">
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
        <div className="footer-bottom">Open Wednesday to Saturday. Fully licensed, no BYO.</div>
      </footer>
    </div>
  )
}
