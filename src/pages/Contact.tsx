import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSiteContent } from '../content/SiteContent'
import SocialLinks from '../components/SocialLinks'
import Sketch from '../components/Sketch'
import Copy from '../components/Copy'
import DriveMap from '../components/DriveMap'

export default function Contact() {
  const { settings, pageText } = useSiteContent()
  const text = pageText.contact
  const [status, setStatus] = useState<'idle' | 'opened' | 'fallback'>('idle')

  function printMap() {
    document.body.classList.add('print-map')
    window.addEventListener('afterprint', () => document.body.classList.remove('print-map'), { once: true })
    window.print()
  }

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
          <img fetchPriority="high"
            src="/images/External.webp"
            alt="Birches Restaurant from Mt Mee Road"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title">Contact</h1>
          <p className="page-lede">
            <Copy text={text.lede} />
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="contact-block">
              <h2>Address</h2>
              <p>{settings.addressLine1}</p>
              <p>{settings.addressLine2}</p>
              <p style={{ marginTop: '0.75rem' }}>
                <a href={settings.mapsUrl} target="_blank" rel="noreferrer">
                  Get directions on Google Maps
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>

            <div className="contact-block">
              <h2>Phone and email</h2>
              <p>
                <a href={`tel:${settings.phoneTel}`}>{settings.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
              <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'rgba(20,26,22,0.74)' }}>
                <Copy text={text.walkInNote} />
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
              <h2>Social</h2>
              <p className="section-copy" style={{ marginTop: 0, maxWidth: '22rem' }}>
                <Copy text={text.socialText} />
              </p>
              <SocialLinks className="share-socials" />
            </div>
          </div>

          <div className="contact-aside-col">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2 className="section-heading" style={{ fontSize: '2rem' }}>
                Email us
              </h2>

              {status === 'opened' && (
                <div className="form-success" role="status">
                  Nothing has been sent yet. If your email app opens, send the draft
                  from there. If it doesn&apos;t, email{' '}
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
                  Number of people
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
                  placeholder="A booking, a function, or a question"
                />
              </label>

              <p className="form-note">{settings.bookingNote}</p>

              <button className="btn btn-forest" type="submit">
                Open email
              </button>
            </form>

            <Sketch
              className="sketch-contact"
              src="/images/sketches/elkhorn-fern.webp"
              alt="Graphite pencil sketch of an elkhorn fern growing on rough eucalypt bark"
              name="Elkhorn fern"
              width={1152}
              height={864}
            />
          </div>
        </div>
      </section>

      <section className="section section-tight finding-us" style={{ paddingTop: 0 }}>
        <div className="container split">
          <figure className="drive-map-figure">
            <DriveMap />
          </figure>
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.directionsHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.directionsText} />
            </p>
            <p className="section-copy">
              <Copy text={text.printNote} />
            </p>
            <div className="finding-us-actions">
              <button className="btn btn-forest" type="button" onClick={printMap}>
                Print the map
              </button>
              <a className="btn btn-outline-dark" href={settings.mapsUrl} target="_blank" rel="noreferrer">
                Open in Google Maps
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="map-panel">
        <img loading="lazy" decoding="async"
          src="/images/sketches/somerset-trail.webp"
          alt="Pencil panorama from the Somerset Trail, with a rocky lookout, gums, ridges and the dam"
        />
        <div className="hero-shade" />
        <div className="map-panel-inner">
          <h2 className="section-heading">
            <Copy text={text.parkingHeading} />
          </h2>
          <p>
            <Copy text={text.parkingText} />
          </p>
          <a className="btn btn-primary" href={`tel:${settings.phoneTel}`}>
            Call to book
          </a>
        </div>
      </section>
    </>
  )
}
