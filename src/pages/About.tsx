import { Link } from 'react-router-dom'
import Sketch from '../components/Sketch'
import Copy from '../components/Copy'
import { useSiteContent } from '../content/SiteContent'
import { responsiveImage } from '../content/images'

export default function About() {
  const text = useSiteContent().pageText.about
  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img fetchPriority="high"
            src="/images/Table-Seating.webp"
            alt="Long tables set on the verandah"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title">About</h1>
          <p className="page-lede">
            <Copy text={text.lede} />
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container sketch-aside">
          <div>
            <h2 className="section-heading">
              <Copy text={text.nameHeading} />
            </h2>
            <p className="section-copy" style={{ maxWidth: '42rem' }}>
              <Copy text={text.nameText} />
            </p>
            <h2 className="section-heading" style={{ marginTop: '2.5rem' }}>
              <Copy text={text.mountainHeading} />
            </h2>
            <p className="section-copy" style={{ maxWidth: '42rem' }}>
              <Copy text={text.mountainText} />
            </p>
          </div>
          <Sketch
            className="sketch-feature"
            src="/images/sketches/kookaburra.webp"
            alt="Coloured pencil and graphite sketch of a laughing kookaburra perched on a eucalypt branch"
            name="Laughing kookaburra"
          />
        </div>
      </section>

      <section className="section section-tight" style={{ paddingTop: 0 }}>
        <div className="container owner-quotes">
          <blockquote>
            <p className="quote">
              &ldquo;We are a team in the kitchen. Using the freshest and highest quality
              ingredients, we prepare and cook everything on site to create innovative,
              generous and delicious meals. Variety is the key and catering for all
              tastes and needs is important to me&rdquo;.
            </p>
            <footer className="quote-attr">
              Darren Page<span>Chef / Host</span>
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="section section-tight" style={{ paddingTop: 0 }}>
        <div className="container split reverse">
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.insideHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.insideText} />
            </p>
          </div>
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/Fireplace.webp', '(min-width: 901px) 40vw, 100vw')}
              alt="The fireplace, lit"
            />
          </div>
        </div>
      </section>

      <section className="section section-dark section-dark--food">
        <div className="container split">
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              src="/images/Food3.webp"
              alt="A main course at Birches"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.foodHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.foodText} />
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tight" style={{ paddingBottom: 0 }}>
        <div className="container owner-quotes owner-quotes--plain">
          <blockquote>
            <p className="quote">
              &ldquo;We take pride in our personal attention to detail, warm hospitality
              and service&rdquo;.
            </p>
            <footer className="quote-attr">
              Lynn Page<span>Function Coordinator / Host</span>
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-copy">
            <h2 className="section-heading">
              <Copy text={text.functionsHeading} />
            </h2>
            <p className="section-copy">
              <Copy text={text.functionsText} />
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-forest" to="/events">
                Weddings and functions
              </Link>
            </p>
          </div>
          <div className="split-photo">
            <img loading="lazy" decoding="async"
              {...responsiveImage('/images/ChristmasinJuly1.webp', '(min-width: 901px) 40vw, 100vw')}
              alt="Christmas in July celebration at Birches"
            />
          </div>
        </div>
      </section>

      <section className="section section-tight sketch-section">
        <div className="container">
          <h2 className="section-heading">
            <Copy text={text.sketchHeading} />
          </h2>
          <div className="sketch-strip">
            <Sketch
              framed
              src="/images/sketches/king-parrot.webp"
              alt="Coloured pencil and graphite sketch of a male Australian king-parrot perched on a eucalypt branch"
              name="Australian king-parrot"
            />
            <Sketch
              framed
              src="/images/sketches/echidna.webp"
              alt="Graphite pencil sketch of a short-beaked echidna foraging in leaf litter"
              name="Short-beaked echidna"
              width={1152}
              height={864}
            />
            <Sketch
              framed
              src="/images/sketches/lace-monitor.webp"
              alt="Coloured pencil and graphite sketch of a lace monitor clinging to rough eucalypt bark"
              name="Lace monitor"
            />
          </div>
        </div>
      </section>

      {text.showAcknowledgement && (
        <section className="section section-tight acknowledgement">
          <div className="container acknowledgement-inner">
            <Sketch
              className="acknowledgement-sketch"
              src="/images/sketches/squirrel-glider.webp"
              alt="Coloured pencil and graphite sketch of a squirrel glider sitting on a eucalypt branch, its bushy tail tipped with black"
              name="Squirrel glider"
            />
            <div>
              <p className="acknowledgement-text">
                <Copy text={text.acknowledgementText} />
              </p>
              <p className="section-copy acknowledgement-note">
                <Copy text={text.dahmongahText} />
              </p>
            </div>
            <svg
              className="acknowledgement-flag"
              viewBox="0 0 2 1"
              role="img"
              aria-label="Australian Aboriginal Flag, designed by Harold Thomas"
            >
              <rect width="2" height="0.5" fill="#000" />
              <rect y="0.5" width="2" height="0.5" fill="#e03c31" />
              <circle cx="1" cy="0.5" r="0.25" fill="#ffc72c" />
            </svg>
          </div>
        </section>
      )}
    </>
  )
}
