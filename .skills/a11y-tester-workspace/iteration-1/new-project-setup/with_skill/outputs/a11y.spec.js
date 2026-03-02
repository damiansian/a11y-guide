import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

for (const route of routes) {
  test(`${route.name} page (${route.path}) has no axe violations`, async ({ page }) => {
    await page.goto(route.path)
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa', 'best-practice'])
      .analyze()

    const violations = results.violations.map((v) => {
      const nodes = v.nodes
        .map((n) => `    ${n.html.substring(0, 120)}`)
        .join('\n')
      return `[${v.impact}] ${v.id}: ${v.description}\n  Help: ${v.helpUrl}\n  Nodes (${v.nodes.length}):\n${nodes}`
    })

    expect(
      results.violations,
      `${violations.length} violations on ${route.path}:\n\n${violations.join('\n\n')}`
    ).toHaveLength(0)
  })
}

// Additional structural tests
test('All pages have proper heading hierarchy', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route.path)
    await page.waitForLoadState('networkidle')

    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all()
    const headingLevels = []

    for (const heading of headings) {
      const tagName = await heading.evaluate((el) => el.tagName)
      headingLevels.push(parseInt(tagName.substring(1)))
    }

    // Check for skipped heading levels (e.g., h1 -> h3)
    for (let i = 1; i < headingLevels.length; i++) {
      const diff = headingLevels[i] - headingLevels[i - 1]
      expect(
        diff <= 1,
        `Heading hierarchy violation on ${route.path}: jumped from h${headingLevels[i - 1]} to h${headingLevels[i]}`
      ).toBeTruthy()
    }
  }
})

test('All form inputs have associated labels', async ({ page }) => {
  await page.goto('/contact')
  await page.waitForLoadState('networkidle')

  const inputs = await page.locator('input[type="text"], textarea').all()

  for (const input of inputs) {
    const inputId = await input.getAttribute('id')
    const inputName = await input.getAttribute('name')

    if (inputId) {
      const label = await page.locator(`label[for="${inputId}"]`).count()
      expect(
        label > 0,
        `Input with id="${inputId}" has no associated label`
      ).toBeTruthy()
    } else {
      // Check if input has aria-label
      const ariaLabel = await input.getAttribute('aria-label')
      expect(
        ariaLabel,
        `Input with name="${inputName}" has no id and no aria-label`
      ).toBeTruthy()
    }
  }
})

test('Images have alt text', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route.path)
    await page.waitForLoadState('networkidle')

    const images = await page.locator('img').all()

    for (const img of images) {
      const alt = await img.getAttribute('alt')
      const src = await img.getAttribute('src')

      // Skip decorative images (if needed), but for this test we require alt on all
      expect(alt !== null && alt !== '', `Image ${src} on ${route.path} missing alt text`).toBeTruthy()
    }
  }
})
