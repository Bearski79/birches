import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/Table-Seating.jpg"
            alt="Open dining room with timber floors and soft natural light"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title reveal">About</h1>
          <p className="page-lede reveal reveal-delay-1">
            Named for the country atmosphere guests have always loved on Mt Mee.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <span className="eyebrow">Welcome</span>
          <h2 className="section-heading">Harmony between wildlife and countryside</h2>
          <p className="section-copy" style={{ maxWidth: '42rem' }}>
            Nestled on picturesque Mt Mee, Birches enjoys views across rural
            countryside out to the Redcliffe Peninsula, Moreton Bay, and Moreton
            Island. Across the road sits a quaint country church — a short stroll
            with a character all its own. Whatever the season, day or night, the
            ambience of this unique Queenslander stays with you.
          </p>
        </div>
      </section>

      <section className="section section-tight" style={{ paddingTop: 0 }}>
        <div className="container split reverse">
          <div className="split-copy">
            <span className="eyebrow">Inside</span>
            <h2 className="section-heading">Timber, firelight, verandahs</h2>
            <p className="section-copy">
              A high raked timber ceiling, brushbox floors, and a magnificent
              fireplace sit at the centre. French doors open to verandahs with
              drop-down clear blinds for changeable weather — dine inside or out
              with the hills beyond.
            </p>
          </div>
          <div className="split-photo">
            <img src="/images/Fireplace.jpg" alt="Crackling fire in the Birches fireplace" />
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/Food3.jpg"
              alt="A generously plated dish from the Birches kitchen"
            />
          </div>
          <div className="split-copy">
            <p className="quote">
              “Using the freshest and highest quality ingredients, we prepare and
              cook everything on site to create innovative, generous and delicious
              meals.”
            </p>
            <p className="quote-attr">Darren Page — Chef / Host</p>
            <p className="section-copy" style={{ marginTop: '2rem' }}>
              Dietary needs are happily catered for. Kids are welcome. The
              restaurant seats about 80 inside, with verandah space for around 60
              more.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-copy">
            <span className="eyebrow">Celebrations</span>
            <h2 className="section-heading">Weddings, parties &amp; groups</h2>
            <p className="section-copy">
              Functions are a speciality — weddings, Christmas in July, Valentine’s
              Day, parties, and coach groups. See what’s on offer and enquire when
              you’re ready.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-forest" to="/events">
                Explore events
              </Link>
            </p>
          </div>
          <div className="split-photo">
            <img
              src="/images/ChristmasinJuly1.jpg"
              alt="Christmas in July celebration at Birches"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed" style={{ minHeight: '55vh' }}>
        <div className="hero-media">
          <img
            src="/images/CarParkJakaranda.jpg"
            alt="Jacaranda trees near Birches car park"
          />
          <div className="hero-shade" style={{ background: 'var(--overlay)' }} />
        </div>
        <div className="full-bleed-inner">
          <p className="quote" style={{ margin: '0 auto', color: 'var(--white)' }}>
            “We take pride in our personal attention to detail, warm hospitality
            and service.”
          </p>
          <p
            className="quote-attr"
            style={{
              color: 'var(--white)',
              fontWeight: 600,
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.85), 0 0 18px rgba(0, 0, 0, 0.55)',
            }}
          >
            Lynn Page — Function Coordinator / Host
          </p>
        </div>
      </section>
    </>
  )
}
