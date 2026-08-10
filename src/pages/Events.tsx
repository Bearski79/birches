import { Link } from 'react-router-dom'

export default function Events() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/Wedding4.jpg"
            alt="A celebration set among the gardens at Birches"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title reveal">Events</h1>
          <p className="page-lede reveal reveal-delay-1">
            Weddings, Christmas in July, Valentine&apos;s Day, and gatherings of every kind.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container-narrow">
          <span className="eyebrow">Celebrate with us</span>
          <h2 className="section-heading">A setting made for special days</h2>
          <p className="section-copy" style={{ maxWidth: '42rem' }}>
            From intimate dinners by the fire to garden celebrations and coach
            groups, Birches is built for occasions. About 80 guests inside, around
            60 on the verandahs, and shady gardens when the day calls for open air.
            Lynn coordinates functions with care - tell us what you have in mind.
          </p>
        </div>
      </section>

      <section className="event-band event-band--wedding">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/Wedding1.jpg"
              alt="Wedding celebration at Birches Restaurant"
            />
          </div>
          <div className="split-copy">
            <span className="eyebrow">Weddings</span>
            <h2 className="section-heading">Your day on Mt Mee</h2>
            <p className="section-copy">
              Weddings are a true speciality. Exchange vows with the ranges beyond,
              then dine inside by the fire or out on the verandahs - with the
              country church just a stroll across the road when you want that
              timeless touch.
            </p>
          </div>
        </div>
      </section>

      <section className="event-band event-band--christmas">
        <div className="container split reverse">
          <div className="split-copy">
            <span className="eyebrow">Mid-year cheer</span>
            <h2 className="section-heading">Christmas in July</h2>
            <p className="section-copy">
              A Birches favourite - festive menus, live entertainment, and winter
              warmth when July rolls around. Book early; it fills quickly every year.
            </p>
          </div>
          <div className="split-photo">
            <img
              src="/images/ChristmasinJuly2.jpg"
              alt="Christmas in July at Birches"
            />
          </div>
        </div>
      </section>

      <section className="event-band event-band--valentines">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/ValentinesFireplace.jpg"
              alt="Romantic fireplace setting for Valentine's Day at Birches"
            />
          </div>
          <div className="split-copy">
            <span className="eyebrow">February</span>
            <h2 className="section-heading">Valentine&apos;s Day</h2>
            <p className="section-copy">
              Firelight, a special menu, and a table for two - or a larger
              celebration if love arrives with friends. Enquire ahead for
              Valentine&apos;s sittings and packages.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div className="split-copy">
            <span className="eyebrow">Private functions</span>
            <h2 className="section-heading">Parties, milestones &amp; groups</h2>
            <p className="section-copy">
              Birthdays, anniversaries, work gatherings, and coach groups are warmly
              welcome. Dietary needs are catered for, kids are happily looked after,
              and the team takes pride in the details that make a day memorable.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-primary" to="/contact">
                Enquire about an event
              </Link>
            </p>
          </div>
          <div className="split-photo">
            <img
              src="/images/ChristmasinJuly4.jpg"
              alt="Guests gathered for a function at Birches"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed" style={{ minHeight: '50vh' }}>
        <div className="hero-media">
          <img
            src="/images/Wedding3.jpg"
            alt="Evening celebration atmosphere at Birches"
          />
          <div className="hero-shade" style={{ background: 'var(--overlay-strong)' }} />
        </div>
        <div className="full-bleed-inner">
          <h2 className="section-heading">Ready to plan?</h2>
          <p>
            Interested in hosting an event at our beautiful restaurant? Our staff
            are happy to discuss dates, guest numbers, and how we can make the day
            feel special - get in touch and we&apos;ll take it from there.
          </p>
          <p style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-primary" to="/contact">
              Contact us
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
