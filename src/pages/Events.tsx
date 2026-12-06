import { Link } from 'react-router-dom'
import { useSiteContent } from '../content/SiteContent'
import Sketch from '../components/Sketch'
import Copy from '../components/Copy'
import { responsiveImage } from '../content/images'

export default function Events() {
  const text = useSiteContent().pageText.events
  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img fetchPriority="high"
            src="/images/Wedding4.webp"
            alt="The dining room set for a wedding, with the fire lit"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title">Events</h1>
          <p className="page-lede">
            <Copy text={text.lede} />
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container sketch-aside">
          <div>
            <h2 className="section-heading">
              <Copy text={text.seatingHeading} />
            </h2>
            <p className="section-copy" style={{ maxWidth: '42rem' }}>
              <Copy text={text.seatingText} />
            </p>
          </div>
          <Sketch
            className="sketch-feature"
            src="/images/sketches/grass-tree.webp"
            alt="Coloured pencil and graphite sketch of a grass tree with its tall flower spike"
            name="Grass tree"
          />
        </div>
      </section>

      <section className="event-band event-band--wedding">
        <div className="container split">
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/Wedding1.webp', '(min-width: 901px) 68vw, 80vw')}
              alt="The dining room set up for a wedding reception"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.weddingsHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.weddingsText} />
            </p>
          </div>
        </div>
      </section>

      <section className="event-band event-band--christmas">
        <div className="container split reverse">
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.christmasHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.christmasText} />
            </p>
          </div>
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/ChristmasinJuly2.webp', '(min-width: 901px) 40vw, 45vw')}
              alt="Christmas in July at Birches"
            />
          </div>
        </div>
      </section>

      <section className="event-band event-band--valentines">
        <div className="container split">
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/ValentinesFireplace.webp', '(min-width: 901px) 46vw, 55vw')}
              alt="The fireplace decorated with candles and balloons for Valentine's Day"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.valentinesHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.valentinesText} />
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark section-dark--parties">
        <div className="container split">
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.partiesHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.partiesText} />
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-primary" to="/contact">
                Enquire about an event
              </Link>
            </p>
          </div>
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/ChristmasinJuly4.webp', '(min-width: 901px) 40vw, 100vw')}
              alt="A table set with Christmas crackers beside the fire"
            />
          </div>
        </div>
      </section>

      <section className="full-bleed" style={{ minHeight: '50vh' }}>
        <div className="hero-media">
          <img loading="lazy" decoding="async"
            src="/images/Wedding3.webp"
            alt=""
          />
          <div className="hero-shade" style={{ background: 'var(--overlay-strong)' }} />
        </div>
        <div className="full-bleed-inner">
          <h2 className="section-heading">
            <Copy text={text.talkHeading} />
          </h2>
          <p>
            <Copy text={text.talkText} />
          </p>
        </div>
      </section>
    </>
  )
}
