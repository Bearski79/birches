import { isBannerActive } from '../content/sanity'
import { useSiteContent } from '../content/SiteContent'

export default function AlertBanner() {
  const { settings } = useSiteContent()
  const banner = settings.banner

  if (!isBannerActive(banner)) return null

  return (
    <div className="alert-banner" role="status">
      <div className="alert-banner-inner">{banner.message}</div>
    </div>
  )
}
