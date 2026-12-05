import { Link } from 'react-router-dom'
import Sketch from '../components/Sketch'

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-media">
          <img
            src="/images/Table-Seating.jpg"
            alt="Long tables set on the verandah"
          />
          <div className="hero-shade" />
        </div>
        <div className="page-hero-content">
          <h1 className="page-title">About</h1>
          <p className="page-lede">
            We&apos;re Darren and Lynn, and Birches has been our place for many years.
            Darren does the cooking and likes to come out for a chat, and Lynn is the
            one to ask for if you&apos;re planning a function.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container sketch-aside">
          <div>
            <h2 className="section-heading">On top of <span className="nowrap">Mt Mee</span></h2>
            <p className="section-copy" style={{ maxWidth: '42rem' }}>
              You&apos;ll find us at 1350 <span className="nowrap">Mt Mee</span> Road, on top of the
              mountain. Take a seat out on the verandah and you&apos;re looking over the
              paddocks, and on a clear day you can pick out Redcliffe and see across
              Moreton Bay to Moreton Island. There&apos;s a small country church just across
              the road if you feel like stretching your legs after lunch. In summer most
              people like to eat out on the verandah, and in winter we light the fire
              and everyone moves inside to be near it.
            </p>
          </div>
          <Sketch
            className="sketch-feature"
            src="/images/sketches/kookaburra.png"
            alt="Coloured pencil and graphite sketch of a laughing kookaburra perched on a eucalypt branch"
            name="Laughing kookaburra"
          />
        </div>
      </section>

      <section className="section section-tight" style={{ paddingTop: 0 }}>
        <div className="container split reverse">
          <div className="split-copy">
            <h2 className="section-heading">Inside the Queenslander</h2>
            <p className="section-copy">
              Come inside and it&apos;s all one room, with brushbox floors under your feet
              and a raked timber ceiling overhead. The fire sits in the middle, and we
              light it as soon as the weather cools off. On a good day we open the French
              doors onto the verandahs, and if it turns windy or wet we drop the clear
              blinds so you can still sit outside and stay dry. Between the two we have
              room for about 80 of you inside and about 60 on the verandahs.
            </p>
          </div>
          <div className="split-photo">
            <img src="/images/Fireplace.jpg" alt="The fireplace, lit" />
          </div>
        </div>
      </section>

      <section className="section section-dark section-dark--food">
        <div className="container split">
          <div className="split-photo">
            <img
              src="/images/Food3.jpg"
              alt="A main course at Birches"
            />
          </div>
          <div className="split-copy">
            <h2 className="section-heading">The food</h2>
            <p className="section-copy">
              Darren does the cooking, and he looks after people out the front as
              well, so don&apos;t be surprised if he stops at your table for a chat.
              Everything is cooked here in our own kitchen. You can have all three
              courses if you like, an entree, a main and a dessert, or just come up for
              coffee and cake. If you&apos;re vegetarian, or there&apos;s something you can&apos;t
              eat, let us know when you book so Darren can plan for you. You&apos;re welcome
              to bring the kids. We&apos;re fully licensed, so you can have a glass of wine
              with your meal, and there&apos;s no BYO.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-copy">
            <h2 className="section-heading">Weddings and functions</h2>
            <p className="section-copy">
              We host a lot of weddings here, and plenty of birthdays and
              anniversaries as well. Christmas in July books out, so ring Lynn early if
              you&apos;d like to come along to that. If you have a wedding or a party of your
              own in mind, a date and a rough idea of numbers is all she needs to get
              started.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-forest" to="/events">
                Weddings and functions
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

      <section className="section section-tight sketch-section">
        <div className="container">
          <h2 className="section-heading">
            Friends you might meet on <span className="nowrap">Mt Mee</span>
          </h2>
          <div className="sketch-strip">
            <Sketch
              framed
              src="/images/sketches/king-parrot.png"
              alt="Coloured pencil and graphite sketch of a male Australian king-parrot perched on a eucalypt branch"
              name="Australian king-parrot"
            />
            <Sketch
              framed
              src="/images/sketches/echidna.png"
              alt="Graphite pencil sketch of a short-beaked echidna foraging in leaf litter"
              name="Short-beaked echidna"
            />
            <Sketch
              framed
              src="/images/sketches/lace-monitor.png"
              alt="Coloured pencil and graphite sketch of a lace monitor clinging to rough eucalypt bark"
              name="Lace monitor"
            />
          </div>
        </div>
      </section>

    </>
  )
}
