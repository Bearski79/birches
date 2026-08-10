import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSiteContent } from '../content/SiteContent'
import SocialLinks from '../components/SocialLinks'

export default function Contact() {
  const { settings } = useSiteContent()
  const [status, setStatus] = useState<'idle' | 'opened' | 'fallback'>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const phone = String(data.get('phone') || '')
    const guests = String(data.get('guests') || '')
    const when = String(data.get('when') || '')
    const message = String(data.get('message') || '')

    const subject = encodeURIComponent(`Birches enquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nGuests: ${guests}\nPreferred date: ${when}\n\n${message}`,
    )
    const mailto = `mailto:${settings.email}?subject=${subject}&body=${body}`

    // mailto cannot confirm send - guide the user instead of claiming success
    const opener = window.open(mailto, '_blank')
    if (!opener) {
      window.location.href = mailto
    }

    window.setTimeout(() => {
      setStatus('opened')
    }, 300)
  }

  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/External.jpg"
            alt="Birches Restaurant from Mt Mee Road"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title reveal">Contact</h1>
          <p className="page-lede reveal reveal-delay-1">
            Bookings, enquiries, and same-day tables - phone is best.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="contact-block">
              <h2>Visit</h2>
              <p>{settings.addressLine1}</p>
              <p>{settings.addressLine2}</p>
              <p style={{ marginTop: '0.75rem' }}>
                <a href={settings.mapsUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps →
                </a>
              </p>
            </div>

            <div className="contact-block">
              <h2>Call or write</h2>
              <p>
                <a href={`tel:${settings.phoneTel}`}>{settings.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
              <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'rgba(20,26,22,0.6)' }}>
                Walk-ins are welcome; bookings are preferred. For a table in the
                next 24 hours, please phone.
              </p>
            </div>

            <div className="contact-block">
              <h2>Hours</h2>
              <ul className="hours-list">
                {settings.hours.map((row) => (
                  <li key={row.day}>
                    <span className="day">{row.day}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-block">
              <h2>Follow along</h2>
              <p className="section-copy" style={{ marginTop: 0, maxWidth: '22rem' }}>
                Find us on Facebook and Instagram
                {settings.hashtag ? (
                  <>
                    {' '}
                    - and tag your visit with <span className="hashtag">{settings.hashtag}</span>
                  </>
                ) : null}
                .
              </p>
              <SocialLinks className="share-socials" />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <span className="eyebrow">Enquiry</span>
            <h2 className="section-heading" style={{ fontSize: '2rem' }}>
              Tell us when you&apos;d like to come
            </h2>

            {status === 'opened' && (
              <div className="form-success" role="status">
                Your email app should open with the enquiry ready to send. If nothing
                opens, email us at{' '}
                <a href={`mailto:${settings.email}`}>{settings.email}</a> or call{' '}
                <a href={`tel:${settings.phoneTel}`}>{settings.phoneDisplay}</a>.
              </div>
            )}

            <div className="form-row">
              <label>
                Name
                <input name="name" type="text" required autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required autoComplete="email" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Phone
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                Guests
                <input name="guests" type="number" min={1} max={140} placeholder="2" />
              </label>
            </div>

            <label>
              Preferred date
              <input name="when" type="text" placeholder="e.g. Saturday lunch" />
            </label>

            <label>
              Message
              <textarea
                name="message"
                required
                placeholder="Booking, wedding, Christmas in July, Valentine's Day, dietary needs…"
              />
            </label>

            <p className="form-note">{settings.bookingNote}</p>

            <button className="btn btn-forest" type="submit">
              Send enquiry
            </button>
          </form>
        </div>
      </section>

      <section className="map-panel">
        <img
          src="/images/ExteriorNatureBeeHouse.jpg"
          alt="Garden approach to Birches Restaurant"
        />
        <div className="hero-shade" />
        <div className="map-panel-inner">
          <h2 className="section-heading">Find us on Mt Mee</h2>
          <p>
            Parking for cars, coaches, and motorbikes. Coach groups welcome. Ramp
            access at the entry. Fully licensed - no BYO.
          </p>
          <a className="btn btn-primary" href={`tel:${settings.phoneTel}`}>
            Call to book
          </a>
        </div>
      </section>
    </>
  )
}
