import { test, expect } from '@playwright/test'

// Home's last section, the closing call to action, starts well below the fold at any width.
const closingHeading = 'Not Sure Where to Start?'
const closingSection = (page: import('@playwright/test').Page) =>
  page.locator('section', { has: page.getByRole('heading', { name: closingHeading }) })

test.describe('section reveal', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } })

  test('a section below the fold waits hidden, then fades in once scrolled into view', async ({ page }) => {
    await page.goto('/')
    const section = closingSection(page)
    await expect(section).toHaveAttribute('data-reveal', 'hidden')

    await section.scrollIntoViewIfNeeded()
    await expect(section).toHaveAttribute('data-reveal', 'shown')
    await expect(section).toHaveCSS('opacity', '1')
  })

  test('the first section, on screen at load, is never hidden', async ({ page }) => {
    await page.goto('/about')
    await expect(page.locator('main section').nth(1)).not.toHaveAttribute('data-reveal', 'hidden')
  })
})

test.describe('under reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('no section is ever hidden', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-reveal]')).toHaveCount(0)
    await expect(closingSection(page)).toHaveCSS('opacity', '1')
  })
})
