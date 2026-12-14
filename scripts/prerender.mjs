// Runs after both Vite builds. Writes static HTML with its own meta tags for every
// route, so pages show without waiting for JavaScript and shared links preview correctly.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const { getSeo, render, routes } = await import('../dist-ssr/entry-server.js')

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function seoTags({ title, description, url }, { index }) {
  const image = new URL('/og.png', url).href
  const meta = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escape(content)}" />`
  return [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    index ? `<link rel="canonical" href="${url}" />` : meta('name', 'robots', 'noindex'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'Kumar Ojaswi, backend systems and applied AI'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
  ].join('\n    ')
}

const template = await readFile('dist/index.html', 'utf8')

async function writePage(route, file, options) {
  const html = template
    .replace('<!--seo-->', () => seoTags(getSeo(route), options))
    .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

for (const route of routes) {
  await writePage(route, route === '/' ? 'dist/index.html' : `dist${route}.html`, { index: true })
}
await writePage('/404', 'dist/404.html', { index: false })
await rm('dist-ssr', { recursive: true })
console.log(`Prerendered ${routes.length} pages and 404.html`)
