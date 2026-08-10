import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container-narrow" style={{ textAlign: 'center' }}>
        <span className="eyebrow">404</span>
        <h1 className="section-heading">Page not found</h1>
        <p className="section-copy" style={{ marginInline: 'auto' }}>
          That page doesn&apos;t exist - or the link may be out of date. Head home
          or get in touch to book a table.
        </p>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '1.75rem' }}>
          <Link className="btn btn-forest" to="/">
            Back to home
          </Link>
          <Link className="btn btn-outline-dark" to="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
