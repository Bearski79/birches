import { Link } from 'react-router-dom'
import { useSiteContent } from '../content/SiteContent'
import SocialLinks from '../components/SocialLinks'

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
          <p className="hero-kicker reveal">Restaurant</p>
          <p className="hero-line reveal reveal-delay-1">
            Nestled on Mt Mee - views, warmth, and generous Australian dining.
          </p>
          <div className="hero-actions reveal reveal-delay-2">
            <Link className="btn btn-primary" to="/menu">
              View the menu
            </Link>
            <Link className="btn btn-ghost" to="/events">
              Event enquiry
            </Link>
          </div>
        </div>

        <div className="scroll-cue">Scroll</div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/External.jpg"
              alt="Birches Restaurant pavilion among trees on Mt Mee Road"
            />
          </div>
          <div className="split-copy">
            <span className="eyebrow">The place</span>
            <h2 className="section-heading">A Queenslander in the trees</h2>
            <p className="section-copy">
              Spectacular views across rural countryside to Moreton Bay - and a
              fireplace that turns winter evenings into something special.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-outline-dark" to="/about">
                Our story
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="moment-strip">
        <article className="moment">
          <Link to="/menu">
            <img src="/images/Food4.jpg" alt="Seasonal dish plated at Birches" />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>The kitchen</h3>
              <p>Fresh, generous, cooked on site.</p>
            </div>
          </Link>
        </article>
        <article className="moment">
          <Link to="/about">
            <img src="/images/Fireplace.jpg" alt="Fire glowing in the restaurant fireplace" />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>The fire</h3>
              <p>Warmth at the heart of the room.</p>
            </div>
          </Link>
        </article>
        <article className="moment">
          <Link to="/events">
            <img
              src="/images/Wedding1.jpg"
              alt="Wedding celebration in the Birches garden"
            />
            <div className="moment-shade" />
            <div className="moment-copy">
              <h3>The occasions</h3>
              <p>Weddings, Christmas in July, Valentine&apos;s &amp; more.</p>
            </div>
          </Link>
        </article>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="testimonials-intro">
            <span className="eyebrow">Guest words</span>
            <h2 className="section-heading">Loved on the mountain</h2>
            <p className="section-copy">
              Guests keep coming back for the food, the fire, and the drive.
            </p>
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
                Friendly, professional staff - and the food was the best meal I&apos;ve
                ever eaten.&rdquo;
              </p>
              <footer>Guest review</footer>
            </blockquote>
            <blockquote>
              <p>
                &ldquo;Our golden wedding anniversary with 24 guests - the venue, the food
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
            <span className="eyebrow">Share the moment</span>
            <h2 className="section-heading">Tag us in your visit</h2>
            <p className="section-copy">
              Snap the view, the firelight, or your celebration - then post with{' '}
              <span className="hashtag">{settings.hashtag}</span> so we can celebrate
              it with you.
            </p>
            <SocialLinks className="share-socials" />
          </div>
          <div className="share-photo">
            <img
              src="/images/Wedding2.jpg"
              alt="Guests celebrating an event at Birches"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed">
        <div className="hero-media">
          <img
            src="/images/ExteriorNatureBeeHouse.jpg"
            alt="Garden and nature around Birches Restaurant"
          />
          <div className="hero-shade" style={{ background: 'var(--overlay-strong)' }} />
        </div>
        <div className="full-bleed-inner">
          <span className="eyebrow" style={{ color: 'var(--leaf)' }}>
            Less than an hour from Brisbane
          </span>
          <h2 className="section-heading">Come for lunch. Stay for the view.</h2>
          <p>Wednesday to Saturday - phone ahead for same-day bookings.</p>
          <p style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-primary" to="/contact">
              Plan your visit
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
