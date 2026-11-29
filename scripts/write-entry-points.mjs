// Runs after `vite build`. GitHub Pages has no client-side routing, so every
// URL needs a real file behind it (see docs/adr/0001):
//
// - `<path>.html` for each page in the route registry. Pages serves `/about`
//   from `about.html` with a 200, so direct loads and crawlers get a real
//   status rather than the 404 the fallback carries.
// - `<path>/index.html` as well, for a page that is also a directory (today
//   `/services`, whose Service pages live under it): whichever of the two
//   Pages resolves `/services` to, it lands on a copy of the app.
// - `404.html` for any other URL, so the app still boots and shows its
//   not-found page.
//
// Every file is a byte-for-byte copy of `index.html`; the router renders the
// page from the URL.
import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { siteRoutes } from '../src/site/routes.ts'

const dist = 'dist'
const index = join(dist, 'index.html')

const pagePaths = siteRoutes.map((route) => route.path).filter((path) => path !== '/')
const directories = new Set(pagePaths.flatMap((path) => ancestors(path)))

const targets = ['404.html']
for (const path of pagePaths) {
  targets.push(`${path.slice(1)}.html`)
  if (directories.has(path)) targets.push(`${path.slice(1)}/index.html`)
}

for (const target of targets) {
  const file = join(dist, target)
  mkdirSync(dirname(file), { recursive: true })
  copyFileSync(index, file)
}

/** `/services/group-therapy` → `['/services']`. */
function ancestors(path) {
  const segments = path.split('/').filter(Boolean)
  return segments.slice(1).map((_, i) => `/${segments.slice(0, i + 1).join('/')}`)
}
