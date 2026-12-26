// Prerender every route to static HTML with per-page meta tags.
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import registry from '../src/data/projects.json' with { type: 'json' }

const dist = resolve(import.meta.dirname, '../dist')
const { render } = await import(pathToFileURL(resolve(dist, 'server/entry-server.js')))

const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->')) {
  console.error('dist/index.html is missing the <!--app-html--> marker')
  process.exit(1)
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(path, { title, description, image }) {
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replaceAll(/(property="og:title" content=")[^"]*(")/g, `$1${esc(title)}$2`)
    .replaceAll(/(name="twitter:title" content=")[^"]*(")/g, `$1${esc(title)}$2`)
    .replaceAll(/(name="description"\s+content=")[^"]*(")/g, `$1${esc(description)}$2`)
    .replaceAll(/(property="og:description"\s+content=")[^"]*(")/g, `$1${esc(description)}$2`)
    .replaceAll(/(name="twitter:description"\s+content=")[^"]*(")/g, `$1${esc(description)}$2`)
    .replaceAll(/(property="og:url" content=")[^"]*(")/g, `$1https://shiner.app${path}$2`)
    .replaceAll(/(rel="canonical" href=")[^"]*(")/g, `$1https://shiner.app${path}$2`)
  if (image) {
    html = html
      .replace('</head>', `  <meta property="og:image" content="${esc(image)}" />\n  </head>`)
      .replace(/(name="twitter:card" content=")[^"]*(")/, '$1summary_large_image$2')
  }
  return html.replace('<!--app-html-->', () => render(path))
}

writeFileSync(
  resolve(dist, 'index.html'),
  page('/', {
    title: 'Raymond Shiner — Software Projects',
    description:
      'Explore apps, websites, and developer tools by Raymond Shiner. Browse the code, read engineering notes, and try live projects.',
  }),
)

const urls = ['/', ...registry.projects.map((p) => '/p/' + p.slug + '/')]
writeFileSync(resolve(dist, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://shiner.app/sitemap.xml\n')
writeFileSync(resolve(dist, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((path) => '  <url><loc>https://shiner.app' + path + '</loc></url>'),
  '</urlset>',
].join('\n'))

let count = 1
// Export only the fields the launchers need. No credentials or Home links.
const links = registry.projects
  .filter((p) => p.live_url && p.type !== 'Archive' && p.slug !== 'shiner-apps')
  .map(({ slug, title, live_url, type, blurb }) => ({ slug, title, url: live_url, type, blurb }))
writeFileSync(resolve(dist, 'apps.json'), JSON.stringify(links))
// The legacy Browse host uses a zone-level redirect that preserves paths and queries.
writeFileSync(
  resolve(dist, '_headers'),
  '/apps.json\n  Cache-Control: public, max-age=120\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n',
)
for (const p of registry.projects) {
  const dir = resolve(dist, 'p', p.slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(
    resolve(dir, 'index.html'),
    page(`/p/${p.slug}/`, {
      title: `${p.title} — Raymond Shiner`,
      description: p.blurb,
      image: p.screenshot_url,
    }),
  )
  count++
}

rmSync(resolve(dist, 'server'), { recursive: true, force: true })
console.log(`Prerendered ${count} pages`)
