import { Link } from 'react-router-dom'
import { useSiteContent } from '../content/SiteContent'
import SocialLinks from '../components/SocialLinks'
import Sketch from '../components/Sketch'

export default function Home() {
  const { settings } = useSiteContent()

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img
            src="/images/DeckView.jpg"
            alt="Verandah table set for two overlooking the Mount Mee countryside"
          />
          <div className="hero-shade" />
        </div>

        <div className="hero-content">
          <p className="hero-line">
            Come visit us on the top of <span className="nowrap">Mt Mee</span>, where on a clear day you can take in the
            stunning views of the Sunshine coast hinterland, to the bay. Whether it&apos;s for
            coffee and cake, delicious wine and a 3 course dinner, or even to celebrate a
            special day, we look forward to welcoming you soon.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/menu">
              View the menu
            </Link>
            <Link className="btn btn-ghost" to="/events">
              Weddings and functions
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/External.jpg"
              alt="Birches Restaurant seen from Mt Mee Road"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">A Queenslander in the trees</h2>
            <p className="section-copy">
              When the weather cools down we light the fire in the middle of the dining
              room, and you&apos;re welcome to sit beside it with a hot chocolate or settle in
              for a meal. On a warmer day we open the French doors, and you can eat out on
              the verandah with the paddocks spread out in front of you.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-outline-dark" to="/about">
                More about Birches
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="moment-strip">
        <article className="moment">
          <Link to="/menu">
            <img src="/images/Food4.jpg" alt="A dish from the menu" />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>The menu</h3>
              <p>
                Come for lunch Wednesday to Saturday,
                <br />
                or dinner on a Friday or Saturday night.
              </p>
            </div>
          </Link>
        </article>
        <article className="moment">
          <Link to="/about">
            <img src="/images/Fireplace.jpg" alt="The fireplace, lit" />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>The fireplace</h3>
              <p>
                We light it when the weather cools.
                <br />
                Come and sit by it with a hot chocolate.
              </p>
            </div>
          </Link>
        </article>
        <article className="moment">
          <Link to="/events">
            <img
              src="/images/Wedding1.jpg"
              alt="The dining room set up for a wedding reception"
            />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>Weddings and functions</h3>
              <p>
                Planning a wedding, a party or a coach trip?
                <br />
                Lynn is the one to talk to.
              </p>
            </div>
          </Link>
        </article>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-head-with-sketch testimonials-head">
            <div className="testimonials-intro">
              <h2 className="section-heading">What guests say</h2>
              <a
                className="rating-row"
                href="https://www.tripadvisor.com.au/Restaurant_Review-g12268832-d3454150-Reviews-Birches_Restaurant-Mount_Mee_Queensland.html"
                target="_blank"
                rel="noreferrer"
                aria-label="4.5 out of 5 on TripAdvisor"
              >
                <span className="rating-stars" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.7-5 4.6 1.4 6.5L12 17.8 5.9 20.4 7.3 13.9l-5-4.6 6.6-.7L12 2.5z" /></svg>
                  <svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.7-5 4.6 1.4 6.5L12 17.8 5.9 20.4 7.3 13.9l-5-4.6 6.6-.7L12 2.5z" /></svg>
                  <svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.7-5 4.6 1.4 6.5L12 17.8 5.9 20.4 7.3 13.9l-5-4.6 6.6-.7L12 2.5z" /></svg>
                  <svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.7-5 4.6 1.4 6.5L12 17.8 5.9 20.4 7.3 13.9l-5-4.6 6.6-.7L12 2.5z" /></svg>
                  <svg className="is-half" viewBox="0 0 24 24">
                    <path
                      className="star-empty"
                      d="M12 2.5l2.9 6.1 6.6.7-5 4.6 1.4 6.5L12 17.8 5.9 20.4 7.3 13.9l-5-4.6 6.6-.7L12 2.5z"
                    />
                    <path
                      className="star-half-fill"
                      d="M12 2.5l2.9 6.1 6.6.7-5 4.6 1.4 6.5L12 17.8 5.9 20.4 7.3 13.9l-5-4.6 6.6-.7L12 2.5z"
                    />
                  </svg>
                </span>
                <span className="rating-score">(4.5)</span>
                <span className="rating-source">TripAdvisor</span>
              </a>
            </div>
            <Sketch
              className="sketch-inline"
              src="/images/sketches/fairy-wren.png"
              alt="Coloured pencil and graphite sketch of a male superb fairy-wren perched on a thin twig"
              name="Superb fairy-wren"
            />
          </div>

          <div className="testimonials-grid">
            <blockquote>
              <p>
                &ldquo;In summer, a meal on the verandah with views to the bay. In winter,
                cosy by the fireplace inside. Worth the scenic drive even just for
                the coffee.&rdquo;
              </p>
              <footer>Peta</footer>
            </blockquote>
            <blockquote>
              <p>
                &ldquo;We sat on the deck and felt as if we were eating in the treetops.
                Friendly, professional staff, and the food was the best meal
                I&apos;ve ever eaten.&rdquo;
              </p>
              <footer>TripAdvisor</footer>
            </blockquote>
            <blockquote>
              <p>
                &ldquo;Our golden wedding anniversary with 24 guests. The venue, the food
                and the staff could not be faulted. Attention to detail was next
                level.&rdquo;
              </p>
              <footer>Meg</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section share-section">
        <div className="container share-layout">
          <div className="share-copy">
            <h2 className="section-heading">Find us online</h2>
            <p className="section-copy">
              You&apos;ll find us on Facebook and Instagram. If you take a few photos while
              you&apos;re up here and post them, add{' '}
              <span className="hashtag">{settings.hashtag}</span> so we can find them,
              because we really do enjoy seeing them.
            </p>
            <SocialLinks className="share-socials" />
          </div>
          <div className="share-photo">
            <img
              src="/images/Wedding2.jpg"
              alt="A long table set with flowers and candles"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed">
        <div className="hero-media">
          <img
            src="/images/ExteriorNatureBeeHouse.jpg"
            alt=""
          />
          <div className="hero-shade" style={{ background: 'var(--overlay-strong)' }} />
        </div>
        <div className="full-bleed-inner">
          <h2 className="section-heading">Enjoy the scenic drive up <span className="nowrap">Mt Mee</span></h2>
          <p>
            We&apos;re less than an hour from Brisbane, and you&apos;ll find us open from
            Wednesday to Saturday. If you&apos;d like a table today or tomorrow, it&apos;s best to
            give us a ring rather than email, so we can tell you straight away what we have
            free.
          </p>
          <p style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-primary" to="/contact">
              Hours &amp; bookings
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
