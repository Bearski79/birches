import { formatMenuItemName } from '../content/sanity'
import { useSiteContent } from '../content/SiteContent'

export default function Menu() {
  const { settings, menu } = useSiteContent()

  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/ChristmasinJuly3.jpg"
            alt="A festive dining table at Birches ready for guests"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title reveal">Menu</h1>
          <p className="page-lede reveal reveal-delay-1">
            Modern Australian plates, plus daily specials for morning and afternoon tea.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">From the kitchen</span>
          <h2 className="section-heading">Our menu</h2>
          <p className="menu-note">{menu.intro}</p>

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
              Call for today’s specials · {settings.phoneDisplay}
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
