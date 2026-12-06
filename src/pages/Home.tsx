import { Link } from 'react-router-dom'
import { useSiteContent } from '../content/SiteContent'
import SocialLinks from '../components/SocialLinks'
import Sketch from '../components/Sketch'
import Copy from '../components/Copy'
import { dinnerDays, openDays } from '../content/hours'
import { responsiveImage } from '../content/images'

export default function Home() {
  const { settings, pageText } = useSiteContent()
  const text = pageText.home

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img fetchPriority="high"
            src="/images/DeckView.webp"
            alt="Verandah table set for two overlooking the Mount Mee countryside"
          />
          <div className="hero-shade" />
        </div>

        <div className="hero-content">
          <h1 className="visually-hidden">Birches Restaurant, Mount Mee</h1>
          <p className="hero-line">
            <Copy text={text.heroText} />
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
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/External.webp', '(min-width: 901px) 40vw, 100vw')}
              alt="Birches Restaurant seen from Mt Mee Road"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.splitHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.splitText} />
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
            <img loading="lazy" decoding="async" src="/images/Food4.webp" alt="A dish from the menu" />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>The menu</h3>
              <p>
                Come for lunch {openDays(settings.hours)},
                <br />
                or dinner on {dinnerDays(settings.hours)} night.
              </p>
            </div>
          </Link>
        </article>
        <article className="moment">
          <Link to="/about">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/Fireplace.webp', '(min-width: 901px) 40vw, 100vw')}
              alt="The fireplace, lit"
            />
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
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/Wedding1.webp', '(min-width: 901px) 48vw, 100vw')}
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
                aria-label="Rated 4.5 out of 5 on TripAdvisor (opens in a new tab)"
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
              <br />
              <a
                className="reviews-link"
                href="https://www.google.com/maps/search/?api=1&query=Birches+Restaurant+1350+Mt+Mee+Road+Mount+Mee"
                target="_blank"
                rel="noreferrer"
              >
                Read our Google reviews
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
            <Sketch
              className="sketch-inline"
              src="/images/sketches/fairy-wren.webp"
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
            <h2 className="section-heading">
              <Copy text={text.shareHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.shareText} />
            </p>
            <SocialLinks className="share-socials" />
          </div>
          <div className="share-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/Wedding2.webp', '(min-width: 901px) 40vw, 100vw')}
              alt="A long table set with flowers and candles"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed">
        <div className="hero-media">
          <img loading="lazy" decoding="async"
            src="/images/ExteriorNatureBeeHouse.webp"
            alt=""
          />
          <div className="hero-shade" style={{ background: 'var(--overlay-strong)' }} />
        </div>
        <div className="full-bleed-inner">
          <h2 className="section-heading">
            <Copy text={text.driveHeading} />
          </h2>
          <p>
            <Copy text={text.driveText} />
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
