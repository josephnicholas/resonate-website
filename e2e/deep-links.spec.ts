import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { test, expect } from '@playwright/test'
import { documentTitle, siteRoute, siteRoutes } from '../src/site/routes.ts'

/**
 * The other entry point into the site: loading a URL directly rather than
 * clicking through the nav (see nav.spec.ts). Every route has to boot the app
 * and render its own page plus the shared shell, not just redirect to `/`.
 */
for (const route of siteRoutes) {
  test(`${route.path} renders when loaded directly`, async ({ page }) => {
    await page.goto(route.path)

    await expect(page).toHaveURL(route.path)
    await expect(page).toHaveTitle(documentTitle(route.path))
    await expect(page.getByRole('heading', { name: route.heading, exact: true, level: 1 })).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeAttached()
    await expect(page.getByRole('contentinfo')).toBeAttached()
  })
}

/**
 * GitHub Pages has no client-side routing, so `scripts/write-entry-points.mjs`
 * gives every URL a real file, each a copy of `index.html` so the SPA boots and
 * routes itself (see docs/adr/0001): `<path>.html` per page, so a direct load
 * is served with a 200 rather than as a 404; `<path>/index.html` too for a page
 * that is also a directory; and `404.html` for everything else. The deep-link
 * tests above pass under `vite preview`, which falls back to `index.html` on
 * its own and so cannot catch a missing file.
 *
 * This reads the build output rather than the served site, so it only means
 * something after a real `pnpm build`. CI always builds; locally,
 * `reuseExistingServer` can skip the build in `webServer.command` and leave
 * this asserting on a stale `dist/`.
 */
const distFile = (name: string) => fileURLToPath(new URL(`../dist/${name}`, import.meta.url))
const pagePaths = siteRoutes.map((route) => route.path).filter((path) => path !== '/')

test('the build emits an entry point for every page, and a 404.html fallback, identical to index.html', () => {
  const index = readFileSync(distFile('index.html'), 'utf8')
  const directories = pagePaths.filter((path) => pagePaths.some((other) => other.startsWith(`${path}/`)))
  const entryPoints = [
    '404.html',
    ...pagePaths.map((path) => `${path.slice(1)}.html`),
    ...directories.map((path) => `${path.slice(1)}/index.html`),
  ]

  expect(directories).toContain('/services')
  for (const entryPoint of entryPoints) {
    expect(readFileSync(distFile(entryPoint), 'utf8'), entryPoint).toBe(index)
  }
})

// If Pages resolves `/services` to the `services/` directory, it redirects to
// `/services/`; the router has to render the same page there.
test('/services/ renders the Services page', async ({ page }) => {
  await page.goto('/services/')

  await expect(page.getByRole('heading', { name: siteRoute('/services').heading, exact: true, level: 1 })).toBeVisible()
  await expect(page).toHaveTitle(documentTitle('/services'))
})
