import { Fragment, type ReactNode } from 'react'
import { useSiteContent } from '../content/SiteContent'
import { closedDays, dinnerDays, openDays } from '../content/hours'
import type { SiteSettings } from '../content/types'

// Placeholders staff can type in Sanity page text, e.g. "open {open days}".
const PIECES = /(\{\s*[a-z ]+?\s*\}|Mt Mee)/gi

export function renderCopy(text: string, settings: SiteSettings): ReactNode[] {
  return text.split(PIECES).map((part, index) => {
    const token = /^\{\s*([a-z ]+?)\s*\}$/i.exec(part)?.[1].toLowerCase().replace(/\s+/g, ' ')
    let node: ReactNode = part
    if (part === 'Mt Mee') node = <span className="nowrap">Mt Mee</span>
    else if (token === 'open days') node = openDays(settings.hours)
    else if (token === 'dinner days') node = dinnerDays(settings.hours)
    else if (token === 'closed days') node = closedDays(settings.hours)
    else if (token === 'phone') node = <a href={`tel:${settings.phoneTel}`}>{settings.phoneDisplay}</a>
    else if (token === 'email') node = <a href={`mailto:${settings.email}`}>{settings.email}</a>
    else if (token === 'hashtag') node = settings.hashtag ? <span className="hashtag">{settings.hashtag}</span> : null
    return <Fragment key={index}>{node}</Fragment>
  })
}

/** Page text from Sanity (or the built-in default), with placeholders filled in. */
export default function Copy({ text }: { text: string }) {
  const { settings } = useSiteContent()
  return <>{renderCopy(text, settings)}</>
}
