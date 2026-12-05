import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSiteContent } from '../content/SiteContent'
import SocialLinks from '../components/SocialLinks'
import Sketch from '../components/Sketch'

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
          <h1 className="page-title">Contact</h1>
          <p className="page-lede">
            The best way to book is to give us a ring, especially if you&apos;re hoping for a
            table today or tomorrow. We&apos;re happy to answer any questions while we have you
            on the phone.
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
              <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'rgba(20,26,22,0.6)' }}>
                You&apos;re always welcome to walk in, although it&apos;s safer to book so we can
                keep a table for you. If it&apos;s for today or tomorrow, please phone us.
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
                You&apos;ll find us on Facebook and Instagram.
                {settings.hashtag ? (
                  <>
                    {' '}
                    If you post photos from your visit, tag{' '}
                    <span className="hashtag">{settings.hashtag}</span> so we can see them.
                  </>
                ) : null}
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
              src="/images/sketches/elkhorn-fern.png"
              alt="Graphite pencil sketch of an elkhorn fern growing on rough eucalypt bark"
              name="Elkhorn fern"
            />
          </div>
        </div>
      </section>

      <section className="map-panel">
        <img
          src="/images/sketches/somerset-trail.png"
          alt="Pencil panorama from the Somerset Trail, with a rocky lookout, gums, ridges and the dam"
        />
        <div className="hero-shade" />
        <div className="map-panel-inner">
          <h2 className="section-heading">Parking and access</h2>
          <p>
            There&apos;s parking here for cars and motorbikes, and room for a coach if you&apos;re
            bringing a group. You&apos;ll find a ramp at the entry if steps are a bother. We&apos;re
            fully licensed, so there&apos;s no BYO.
          </p>
          <a className="btn btn-primary" href={`tel:${settings.phoneTel}`}>
            Call to book
          </a>
        </div>
      </section>
    </>
  )
}
