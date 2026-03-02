import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

/**
 * Accessibility test suite for The A11y Guide
 *
 * Runs axe-core against every route in the rendered browser.
 * This catches contrast, ARIA, keyboard, structure, and
 * name/role/value issues on real rendered HTML — not just code.
 *
 * Run: npx playwright test
 * Run with details: npx playwright test --reporter=list
 */

// All routes to test — home + every criterion page
const routes = [
  { name: 'Home', path: '/' },
  // Perceivable
  { name: '1.1.1 Non-text Content', path: '/perceivable/non-text-content' },
  { name: '1.2.1 Audio/Video-only', path: '/perceivable/audio-video-only' },
  { name: '1.2.2 Captions (Prerecorded)', path: '/perceivable/captions-prerecorded' },
  { name: '1.2.3 Audio Description Alt', path: '/perceivable/audio-description-alt' },
  { name: '1.2.4 Captions (Live)', path: '/perceivable/captions-live' },
  { name: '1.2.5 Audio Description', path: '/perceivable/audio-description' },
  { name: '1.3.1 Info and Relationships', path: '/perceivable/info-relationships' },
  { name: '1.3.2 Meaningful Sequence', path: '/perceivable/meaningful-sequence' },
  { name: '1.3.3 Sensory Characteristics', path: '/perceivable/sensory-characteristics' },
  { name: '1.3.4 Orientation', path: '/perceivable/orientation' },
  { name: '1.3.5 Identify Input Purpose', path: '/perceivable/identify-input-purpose' },
  { name: '1.4.1 Use of Color', path: '/perceivable/use-of-color' },
  { name: '1.4.2 Audio Control', path: '/perceivable/audio-control' },
  { name: '1.4.3 Contrast (Minimum)', path: '/perceivable/contrast-minimum' },
  { name: '1.4.4 Resize Text', path: '/perceivable/resize-text' },
  { name: '1.4.5 Images of Text', path: '/perceivable/images-of-text' },
  { name: '1.4.10 Reflow', path: '/perceivable/reflow' },
  { name: '1.4.11 Non-text Contrast', path: '/perceivable/non-text-contrast' },
  { name: '1.4.12 Text Spacing', path: '/perceivable/text-spacing' },
  { name: '1.4.13 Content on Hover/Focus', path: '/perceivable/content-hover-focus' },
  // Operable
  { name: '2.1.1 Keyboard', path: '/operable/keyboard' },
  { name: '2.1.2 No Keyboard Trap', path: '/operable/no-keyboard-trap' },
  { name: '2.1.4 Character Key Shortcuts', path: '/operable/character-key-shortcuts' },
  { name: '2.2.1 Timing Adjustable', path: '/operable/timing-adjustable' },
  { name: '2.2.2 Pause Stop Hide', path: '/operable/pause-stop-hide' },
  { name: '2.3.1 Three Flashes', path: '/operable/three-flashes' },
  { name: '2.4.1 Bypass Blocks', path: '/operable/bypass-blocks' },
  { name: '2.4.2 Page Titled', path: '/operable/page-titled' },
  { name: '2.4.3 Focus Order', path: '/operable/focus-order' },
  { name: '2.4.4 Link Purpose', path: '/operable/link-purpose' },
  { name: '2.4.5 Multiple Ways', path: '/operable/multiple-ways' },
  { name: '2.4.6 Headings and Labels', path: '/operable/headings-labels' },
  { name: '2.4.7 Focus Visible', path: '/operable/focus-visible' },
  { name: '2.4.11 Focus Not Obscured', path: '/operable/focus-not-obscured' },
  { name: '2.5.1 Pointer Gestures', path: '/operable/pointer-gestures' },
  { name: '2.5.2 Pointer Cancellation', path: '/operable/pointer-cancellation' },
  { name: '2.5.3 Label in Name', path: '/operable/label-in-name' },
  { name: '2.5.4 Motion Actuation', path: '/operable/motion-actuation' },
  { name: '2.5.7 Dragging Movements', path: '/operable/dragging-movements' },
  { name: '2.5.8 Target Size', path: '/operable/target-size' },
  // Understandable
  { name: '3.1.1 Language of Page', path: '/understandable/language-of-page' },
  { name: '3.1.2 Language of Parts', path: '/understandable/language-of-parts' },
  { name: '3.2.1 On Focus', path: '/understandable/on-focus' },
  { name: '3.2.2 On Input', path: '/understandable/on-input' },
  { name: '3.2.3 Consistent Navigation', path: '/understandable/consistent-navigation' },
  { name: '3.2.4 Consistent Identification', path: '/understandable/consistent-identification' },
  { name: '3.2.6 Consistent Help', path: '/understandable/consistent-help' },
  { name: '3.3.1 Error Identification', path: '/understandable/error-identification' },
  { name: '3.3.2 Labels or Instructions', path: '/understandable/labels-instructions' },
  { name: '3.3.3 Error Suggestion', path: '/understandable/error-suggestion' },
  { name: '3.3.4 Error Prevention', path: '/understandable/error-prevention' },
  { name: '3.3.7 Redundant Entry', path: '/understandable/redundant-entry' },
  { name: '3.3.8 Accessible Authentication', path: '/understandable/accessible-authentication' },
  // Robust
  { name: '4.1.2 Name Role Value', path: '/robust/name-role-value' },
  { name: '4.1.3 Status Messages', path: '/robust/status-messages' },
]

// ─── Full axe scan on every page ───
for (const route of routes) {
  test(`${route.name} (${route.path}) has no axe violations`, async ({ page }) => {
    await page.goto(route.path)
    // Wait for React to render
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa', 'best-practice'])
      .analyze()

    // Build a readable error message
    const violations = results.violations.map((v) => {
      const nodes = v.nodes.map((n) => `    ${n.html.substring(0, 120)}`).join('\n')
      return `[${v.impact}] ${v.id}: ${v.description}\n  Help: ${v.helpUrl}\n  Nodes (${v.nodes.length}):\n${nodes}`
    })

    expect(
      results.violations,
      `${violations.length} axe violations on ${route.path}:\n\n${violations.join('\n\n')}`
    ).toHaveLength(0)
  })
}

// ─── Keyboard navigation test ───
test('Tab through page without getting trapped', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  const focusedElements = []
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press('Tab')
    const info = await page.evaluate(() => {
      const el = document.activeElement
      return el
        ? `${el.tagName}[${el.getAttribute('aria-label') || el.textContent?.substring(0, 20) || ''}]`
        : 'null'
    })
    focusedElements.push(info)
  }

  // Should have focused multiple different elements
  const unique = new Set(focusedElements)
  expect(unique.size, 'Keyboard focus should move through multiple unique elements').toBeGreaterThan(3)

  // Check for keyboard traps — same element appearing 5+ times in a row
  let maxConsecutive = 1
  let current = 1
  for (let i = 1; i < focusedElements.length; i++) {
    if (focusedElements[i] === focusedElements[i - 1]) {
      current++
      maxConsecutive = Math.max(maxConsecutive, current)
    } else {
      current = 1
    }
  }
  expect(maxConsecutive, 'Focus should not get stuck on the same element').toBeLessThan(5)
})

// ─── Skip link test ───
test('Skip link exists and targets main content', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  // Verify skip link exists in DOM with correct href
  const skipLink = page.locator('a[href="#main-content"]')
  await expect(skipLink, 'Skip link must exist').toHaveCount(1)

  // Verify skip link text is descriptive
  const text = await skipLink.textContent()
  expect(text?.toLowerCase(), 'Skip link should mention "main content"').toContain('main content')

  // Verify the target element exists and is focusable
  const mainContent = page.locator('#main-content')
  await expect(mainContent, 'Main content target must exist').toHaveCount(1)
  const tabIndex = await mainContent.getAttribute('tabindex')
  expect(tabIndex, 'Main content should have tabindex=-1 for programmatic focus').toBe('-1')

  // Verify skip link becomes visible on focus (CSS-based show on :focus)
  await skipLink.focus()
  const isVisible = await skipLink.isVisible()
  expect(isVisible, 'Skip link should become visible when focused').toBe(true)
})

// ─── Color contrast deep check ───
test('No text element has contrast below 4.5:1', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  const results = await new AxeBuilder({ page })
    .withRules(['color-contrast'])
    .analyze()

  expect(
    results.violations,
    `Color contrast failures:\n${results.violations.map((v) =>
      v.nodes.map((n) => `  ${n.html.substring(0, 100)} — ${n.any?.map((a) => a.message).join(', ')}`).join('\n')
    ).join('\n')}`
  ).toHaveLength(0)
})

// ─── Heading hierarchy test ───
test('Main content heading levels are sequential', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  const headingLevels = await page.evaluate(() => {
    // Only check headings inside main content (sidebar uses divs, not headings)
    const main = document.querySelector('main') || document.body
    const headings = main.querySelectorAll('h1, h2, h3, h4, h5, h6')
    return Array.from(headings).map((h) => ({
      level: parseInt(h.tagName[1]),
      text: h.textContent.trim().substring(0, 50),
    }))
  })

  // Must have at least one heading
  expect(headingLevels.length, 'Page should have at least one heading').toBeGreaterThan(0)

  // First heading should be h1
  expect(headingLevels[0]?.level, 'Main content should start with h1').toBe(1)

  // No level should skip more than 1 (h1 -> h3 is a skip)
  for (let i = 1; i < headingLevels.length; i++) {
    const prev = headingLevels[i - 1].level
    const curr = headingLevels[i].level
    expect(
      curr - prev,
      `Heading skip: h${prev} "${headingLevels[i - 1].text}" → h${curr} "${headingLevels[i].text}"`
    ).toBeLessThanOrEqual(1)
  }
})

// ─── Landmark test ───
test('Page has required ARIA landmarks', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  const landmarks = await page.evaluate(() => {
    const main = document.querySelector('main')
    const nav = document.querySelector('nav')
    const skipLink = document.querySelector('[href="#main-content"]')
    return {
      hasMain: !!main,
      hasNav: !!nav,
      hasSkipLink: !!skipLink,
      mainId: main?.id,
      navLabel: nav?.getAttribute('aria-label'),
    }
  })

  expect(landmarks.hasMain, 'Page must have <main> landmark').toBe(true)
  expect(landmarks.hasNav, 'Page must have <nav> landmark').toBe(true)
  expect(landmarks.hasSkipLink, 'Page must have skip link').toBe(true)
  expect(landmarks.mainId, 'Main must have ID for skip link target').toBe('main-content')
  expect(landmarks.navLabel, 'Nav must have aria-label').toBeTruthy()
})
