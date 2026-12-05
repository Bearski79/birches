import { Link } from 'react-router-dom'
import { useSiteContent } from '../content/SiteContent'
import Sketch from '../components/Sketch'

export default function Events() {
  const { settings } = useSiteContent()
  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/Wedding4.jpg"
            alt="The dining room set for a wedding, with the fire lit"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title">Events</h1>
          <p className="page-lede">
            If you have something to celebrate, we&apos;d be glad to have you up here for it. Weddings are what we host most and Christmas in July books out, and if you have a party of your own in mind, Lynn is the one to talk to.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container sketch-aside">
          <div>
            <h2 className="section-heading">How many we can seat</h2>
            <p className="section-copy" style={{ maxWidth: '42rem' }}>
              We can seat about 80 of you inside and about 60 out on the verandahs. If
              you&apos;d like the ceremony or the photos outdoors, there&apos;s the garden under
              the trees for that. Lynn looks after all our functions, so give her a ring
              with your date and a rough number of people and she&apos;ll take it from there.
            </p>
          </div>
          <Sketch
            className="sketch-feature"
            src="/images/sketches/king-parrot.png"
            alt="Coloured pencil and graphite sketch of a male Australian king-parrot perched on a eucalypt branch"
            name="Australian king-parrot"
          />
        </div>
      </section>

      <section className="event-band event-band--wedding">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/Wedding1.jpg"
              alt="The dining room set up for a wedding reception"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">Weddings</h2>
            <p className="section-copy">
              We&apos;ve been hosting weddings here for a long time. You can have the
              ceremony in the garden or on the verandah and the reception inside or out,
              whichever suits you and the weather. There&apos;s a country church across the
              road as well, although it isn&apos;t ours to book, so you&apos;d need to ask them
              yourselves. Once you have a date in mind, Darren and Lynn will work out the
              food and the timing with you here.
            </p>
          </div>
        </div>
      </section>

      <section className="event-band event-band--christmas">
        <div className="container split reverse">
          <div className="split-copy">
            <h2 className="section-heading">Christmas in July</h2>
            <p className="section-copy">
              In July we put on a Christmas menu with live entertainment, and with the
              fire lit it feels like the winter Christmas most of us never get. It books
              out, so get in early if you&apos;d like to join us.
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
              alt="The fireplace decorated with candles and balloons for Valentine's Day"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">Valentine&apos;s Day</h2>
            <p className="section-copy">
              In February we put on a Valentine&apos;s Day menu and decorate the room for
              the occasion. Ring or email us to book a table for the two of you, and
              we&apos;ll let you know what&apos;s on the menu this year.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark section-dark--parties">
        <div className="container split">
          <div className="split-copy">
            <h2 className="section-heading">Parties and groups</h2>
            <p className="section-copy">
              If you&apos;re bringing people up for a birthday, an anniversary or a work
              dinner, tell us what sort of meal you have in mind and we&apos;ll settle the
              menu with you beforehand. That might be three courses, with an entree, a
              main and a dessert, or a morning tea for a coach group on the way through.
              Kids are very welcome.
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
              alt="A table set with Christmas crackers beside the fire"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed" style={{ minHeight: '50vh' }}>
        <div className="hero-media">
          <img
            src="/images/Wedding3.jpg"
            alt=""
          />
          <div className="hero-shade" style={{ background: 'var(--overlay-strong)' }} />
        </div>
        <div className="full-bleed-inner">
          <h2 className="section-heading">Talk to us</h2>
          <p>
            Ring <a href={`tel:${settings.phoneTel}`} style={{ color: 'inherit' }}>{settings.phoneDisplay}</a> or
            email <a href={`mailto:${settings.email}`} style={{ color: 'inherit' }}>{settings.email}</a> with
            your date and how many people you&apos;re expecting, and Lynn or Darren will get
            back to you. We&apos;re closed Sunday to Tuesday, so if you write to us then it
            may take us a couple of days to reply.
          </p>
        </div>
      </section>
    </>
  )
}
