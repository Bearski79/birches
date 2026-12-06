import { useEffect } from 'react'
import pageMeta from '../content/pageMeta.json'

type Meta = { title: string; description: string; image: string }

const pages: Record<string, Meta> = pageMeta.pages

const notFound: Meta = {
  title: `Page not found | ${pageMeta.siteName}`,
  description: pages['/'].description,
  image: pages['/'].image,
}

function setTag(selector: string, attr: 'content' | 'href', value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

export default function PageMeta({ pathname }: { pathname: string }) {
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const meta = pages[path] ?? notFound
    const url = `${pageMeta.siteUrl}${path === '/' ? '/' : path}`
    const image = `${pageMeta.siteUrl}${meta.image}`

    document.title = meta.title
    setTag('meta[name="description"]', 'content', meta.description)
    setTag('link[rel="canonical"]', 'href', url)
    setTag('meta[property="og:title"]', 'content', meta.title)
    setTag('meta[property="og:description"]', 'content', meta.description)
    setTag('meta[property="og:url"]', 'content', url)
    setTag('meta[property="og:image"]', 'content', image)
    setTag('meta[name="twitter:title"]', 'content', meta.title)
    setTag('meta[name="twitter:description"]', 'content', meta.description)
    setTag('meta[name="twitter:image"]', 'content', image)
  }, [pathname])

  return null
}
