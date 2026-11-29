import { AxeBuilder } from '@axe-core/playwright'
import { test, expect } from '@playwright/test'
import { siteRoutes } from '../src/site/routes.ts'

// Sections below the fold wait at `opacity: 0` to fade in as they scroll into view
// (useReveal), and axe skips what it can't see. Under reduced motion nothing is
// hidden, so every section's contrast is checked.
test.use({ contextOptions: { reducedMotion: 'reduce' } })

for (const { path: route, heading } of siteRoutes) {
  test(`${route} has no WCAG AA color-contrast violations`, async ({ page }) => {
    await page.goto(route)
    // `goto` resolves on the load event, which can come before the code-split
    // route mounts; auditing then would scan only the shell.
    await expect(page.getByRole('heading', { name: heading, exact: true, level: 1 })).toBeVisible()

    const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()

    expect(results.violations).toEqual([])
  })
}

test('open desktop services dropdown has no WCAG AA color-contrast violations', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Primary' })
  await nav.getByText('Services', { exact: true }).click()
  await expect(nav.getByRole('link', { name: 'Individual Therapy', exact: true })).toBeVisible()

  const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()

  expect(results.violations).toEqual([])
})

test('open mobile nav menu has no WCAG AA color-contrast violations', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()

  const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()

  expect(results.violations).toEqual([])
})

test('open mobile services dropdown has no WCAG AA color-contrast violations', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const nav = page.getByRole('navigation', { name: 'Primary' })
  await nav.getByText('Services', { exact: true }).click()
  await expect(nav.getByRole('link', { name: 'Individual Therapy', exact: true })).toBeVisible()

  const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()

  expect(results.violations).toEqual([])
})
