// Post-build: pre-render every route into its own index.html (page content, title,
// description, share tags, structured data), plus 404.html and sitemap.xml, so search
// engines and link previews see the full page without running JavaScript.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const meta = JSON.parse(await readFile(join(root, 'src/content/pageMeta.json'), 'utf8'))
// The fonts used above the fold on every page, fetched alongside the CSS instead of after it.
const preloadFonts = ['outfit-latin-400-normal', 'outfit-latin-500-normal', 'cormorant-garamond-latin-500-normal']
const assets = await readdir(join(dist, 'assets'))
const fontLinks = preloadFonts.map((name) => {
  const file = assets.find((f) => f.startsWith(`${name}-`) && f.endsWith('.woff2'))
  if (!file) throw new Error(`No built font file for ${name}`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
})
const template = (await readFile(join(dist, 'index.html'), 'utf8')).replace(
  '</head>',
  () => `  ${fontLinks.join('\n    ')}\n  </head>`,
)
const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setAttr(html, selector, attr, value) {
  const [, tag, key, keyValue] = selector.match(/^(\w+) (\w+)="([^"]+)"$/)
  const re = new RegExp(`(<${tag}\\b[^>]*?\\b${key}="${keyValue}"[^>]*?\\b${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`index.html is missing <${selector}>`)
  return html.replace(re, (_, before, after) => `${before}${escape(value)}${after}`)
}

function buildPage(url, page, { indexable }) {
  const pageUrl = `${meta.siteUrl}${url}`
  const image = `${meta.siteUrl}${page.image}`
  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(page.title)}</title>`)
  html = setAttr(html, 'meta name="description"', 'content', page.description)
  html = setAttr(html, 'meta property="og:title"', 'content', page.title)
  html = setAttr(html, 'meta property="og:description"', 'content', page.description)
  html = setAttr(html, 'meta property="og:url"', 'content', pageUrl)
  html = setAttr(html, 'meta property="og:image"', 'content', image)
  html = setAttr(html, 'meta name="twitter:title"', 'content', page.title)
  html = setAttr(html, 'meta name="twitter:description"', 'content', page.description)
  html = setAttr(html, 'meta name="twitter:image"', 'content', image)
  html = indexable
    ? setAttr(html, 'link rel="canonical"', 'href', pageUrl)
    : html.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />')

  const body = render(url)
  if (!html.includes('<div id="root"></div>')) throw new Error('index.html is missing <div id="root"></div>')
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

for (const [path, page] of Object.entries(meta.pages)) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, buildPage(path, page, { indexable: true }))
}

const notFound = {
  title: `Page not found | ${meta.siteName}`,
  description: meta.pages['/'].description,
  image: meta.pages['/'].image,
}
await writeFile(join(dist, '404.html'), buildPage('/404', notFound, { indexable: false }))

const today = new Date().toISOString().slice(0, 10)
const urls = Object.keys(meta.pages)
  .map((path) => `  <url><loc>${meta.siteUrl}${path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

await rm(ssrDir, { recursive: true, force: true })
console.log(`route-html: pre-rendered ${Object.keys(meta.pages).length} pages, 404.html and sitemap.xml`)
