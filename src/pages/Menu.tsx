import { formatMenuItemName } from '../content/sanity'
import { useSiteContent } from '../content/SiteContent'
import Sketch from '../components/Sketch'

export default function Menu() {
  const { settings, menu } = useSiteContent()

  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/ChristmasinJuly3.jpg"
            alt="Dining table set for Christmas in July"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title">Menu</h1>
          <p className="page-lede">
            Come up for lunch Wednesday to Saturday, or dinner on Friday and Saturday night. You can make it three courses, entree, main and dessert, or just stop for coffee and cake. Morning and afternoon tea changes from day to day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-with-sketch">
            <div>
              <h2 className="section-heading">Lunch &amp; dinner</h2>
              <p className="menu-note">{menu.intro}</p>
            </div>
            <Sketch
              className="sketch-menu"
              src="/images/sketches/banksia.png"
              alt="Coloured pencil and graphite sketch of a hairpin banksia flower spike and serrated leaves"
              name="Hairpin banksia"
            />
          </div>

          <div className="menu-grid">
            {menu.sections.map((section) => (
              <div className="menu-group" key={section.title}>
                <h3>{section.title}</h3>
                {section.note ? (
                  <p style={{ marginTop: '0.5rem', color: 'rgba(20,26,22,0.55)', fontSize: '0.9rem' }}>
                    {section.note}
                  </p>
                ) : null}
                <ul className="menu-items">
                  {section.items.map((item) => (
                    <li className="menu-item" key={`${section.title}-${item.name}`}>
                      <h3>{formatMenuItemName(item.name, item.dietary)}</h3>
                      {item.price ? <span className="price">{item.price}</span> : null}
                      {item.description ? <p>{item.description}</p> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="menu-photos">
            <figure className="tall">
              <img src="/images/Food5.jpg" alt="Main course plated at Birches" />
            </figure>
            <figure>
              <img src="/images/Food2.jpg" alt="Entrée from the Birches kitchen" />
            </figure>
            <figure>
              <img src="/images/Drink1.jpg" alt="A drink served at Birches" />
            </figure>
          </div>

          <p style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <a className="btn btn-forest" href={`tel:${settings.phoneTel}`}>
              Ring {settings.phoneDisplay} for today&apos;s specials
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
