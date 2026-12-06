import { useSiteContent } from '../content/SiteContent'

export default function Privacy() {
  const { settings } = useSiteContent()

  return (
    <section className="section privacy">
      <div className="container-narrow">
        <h1 className="section-heading">Privacy</h1>
        <p className="section-copy">
          We&apos;re a small family restaurant, and we only ask for the details we need to look after
          your booking or your event. Here&apos;s what that means in practice.
        </p>

        <h2>When you ring or email us</h2>
        <p>
          We&apos;ll take your name, phone number or email, and the details of your booking or
          function, such as the date, how many are coming and any dietary needs. We use them to
          hold your table, plan your event and get back to you. We keep them only as long as we
          need them for that, or as long as the law requires for our business records.
        </p>

        <h2>The enquiry form</h2>
        <p>
          The form on our Contact page doesn&apos;t send anything through the website. It opens your
          own email app with a message filled in, and nothing is sent until you press send there.
          The website doesn&apos;t store what you type.
        </p>

        <h2>Using this website</h2>
        <p>
          The site doesn&apos;t use cookies, analytics or advertising trackers, and we don&apos;t
          follow you around the internet.
        </p>
        <p>
          Like any website, our web host keeps standard technical logs, such as your IP address,
          your browser type and the pages you open, to keep the site running and secure. Some of
          the content, like our hours and menu, is loaded from Sanity, the service we use to update
          the site, which also sees your IP address when it sends that content to your browser.
        </p>

        <h2>Links to other sites</h2>
        <p>
          We link to Facebook, Instagram, TripAdvisor and Google Maps. Once you follow one of those
          links, that site&apos;s own privacy policy applies.
        </p>

        <h2>Sharing your details</h2>
        <p>We don&apos;t sell, rent or pass your details on to anyone else.</p>

        <h2>Seeing or changing your details</h2>
        <p>
          If you&apos;d like to know what we hold about you, or want it corrected or deleted, ring us
          on <a href={`tel:${settings.phoneTel}`}>{settings.phoneDisplay}</a> or email{' '}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>. If you&apos;re unhappy with how
          we&apos;ve handled your information, please tell us first so we can put it right. You can
          also contact the{' '}
          <a href="https://www.oaic.gov.au/" target="_blank" rel="noreferrer">
            Office of the Australian Information Commissioner
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          .
        </p>

        <p className="privacy-updated">Last updated December 2026.</p>
      </div>
    </section>
  )
}
