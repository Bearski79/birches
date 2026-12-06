import pageMeta from '../content/pageMeta.json'
import { openingHoursSpecification } from '../content/hours'
import { useSiteContent } from '../content/SiteContent'

export default function StructuredData() {
  const { settings } = useSiteContent()
  const [, locality = settings.addressLine2, region, postcode] =
    settings.addressLine2.match(/^(.*?)\s+([A-Z]{2,3})\s+(\d{4})$/) ?? []

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: pageMeta.siteName,
    url: `${pageMeta.siteUrl}/`,
    image: `${pageMeta.siteUrl}${pageMeta.pages['/'].image}`,
    telephone: `+61${settings.phoneTel.replace(/^0/, '')}`,
    email: settings.email,
    servesCuisine: 'Modern Australian',
    priceRange: '$$',
    acceptsReservations: true,
    hasMenu: `${pageMeta.siteUrl}/menu`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.addressLine1,
      addressLocality: locality,
      addressRegion: region,
      postalCode: postcode,
      addressCountry: 'AU',
    },
    geo: { '@type': 'GeoCoordinates', latitude: -27.0804, longitude: 152.7725 },
    openingHoursSpecification: openingHoursSpecification(settings.hours),
    sameAs: [settings.facebookUrl].filter(Boolean),
  }

  // Escape "<" so CMS text can never close the script element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
