import { useSiteContent } from '../content/SiteContent'

type SocialLinksProps = {
  className?: string
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14 8.2h2.1V5H14c-2.1 0-3.5 1.4-3.5 3.6V11H8.2v3.2h2.3V19h3.2v-4.8h2.4l.5-3.2h-2.9V9c0-.5.3-.8.8-.8Z"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 7.4A4.6 4.6 0 1 0 16.6 12 4.6 4.6 0 0 0 12 7.4Zm0 7.6A3 3 0 1 1 15 12a3 3 0 0 1-3 3Z"
      />
      <path
        fill="currentColor"
        d="M17.5 3h-11A3.5 3.5 0 0 0 3 6.5v11A3.5 3.5 0 0 0 6.5 21h11a3.5 3.5 0 0 0 3.5-3.5v-11A3.5 3.5 0 0 0 17.5 3Zm2 14.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2Z"
      />
      <circle cx="17.3" cy="6.7" r="1.05" fill="currentColor" />
    </svg>
  )
}

export default function SocialLinks({ className = '' }: SocialLinksProps) {
  const { settings } = useSiteContent()

  return (
    <div className={`social-links ${className}`.trim()}>
      {settings.facebookUrl ? (
        <a
          href={settings.facebookUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Birches on Facebook (opens in a new tab)"
        >
          <FacebookIcon />
        </a>
      ) : null}
      {settings.instagramUrl ? (
        <a
          href={settings.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Photos tagged at Birches on Instagram (opens in a new tab)"
        >
          <InstagramIcon />
        </a>
      ) : null}
    </div>
  )
}
