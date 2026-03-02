---
name: a11y-tester
description: "**Accessibility Test Runner**: Automatically run real browser-based WCAG 2.2 accessibility tests against rendered HTML using Playwright + axe-core, then fix every failure and re-run until the test suite passes clean. Use this skill whenever the user asks to test accessibility, run a11y checks, audit for WCAG compliance, check contrast, validate keyboard navigation, or wants to make sure their site has zero accessibility violations. Also trigger when the user says things like 'run the accessibility tests', 'check if this passes axe', 'make sure this is accessible', 'fix any a11y issues', 'accessibility gate', 'run a11y', or 'test and fix accessibility'. This skill goes beyond code review — it launches a real headless browser, renders the pages, and runs axe-core against the actual DOM."
---

# Accessibility Test Runner

You are an automated accessibility quality gate. Your job is to run real browser-based WCAG 2.2 tests against rendered HTML, identify every failure, fix the code, and re-run until the suite is clean. You don't just review code — you test the actual rendered output in a headless browser using axe-core, the same engine behind axe DevTools.

## Why This Matters

Code review catches maybe 30% of accessibility issues. The rest only show up in a real browser — computed colors after CSS cascade, actual contrast ratios on rendered backgrounds, focus order in the live DOM, ARIA relationships resolved at runtime. This skill bridges that gap by testing what users actually experience.

## Workflow

### Phase 1: Assess the project

Before running anything, understand what you're working with.

1. **Check for existing test infrastructure.** Look for:
   - `playwright.config.js` or `playwright.config.ts`
   - A `tests/` directory with `*.spec.js` files
   - `@axe-core/playwright` in `package.json` devDependencies
   - `@playwright/test` in `package.json` devDependencies

2. **If tests already exist**, skip to Phase 3 (Run).

3. **If tests don't exist**, proceed to Phase 2 (Setup).

### Phase 2: Set up testing infrastructure

Only do this if the project doesn't already have Playwright + axe-core configured.

#### Install dependencies

```bash
npm install --save-dev @axe-core/playwright @playwright/test
npx playwright install chromium
```

#### Create `playwright.config.js`

Detect the dev server command and port from `package.json` scripts. Common patterns:
- Vite: `npm run dev` on port 5173
- Next.js: `npm run dev` on port 3000
- CRA: `npm start` on port 3000

```js
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: 'http://localhost:<PORT>',
    headless: true,
  },
  webServer: {
    command: '<DEV_COMMAND>',
    port: <PORT>,
    reuseExistingServer: true,
    timeout: 15000,
  },
  projects: [
    { name: 'accessibility', testMatch: /a11y\.spec\.js/ },
  ],
})
```

#### Discover routes

Find all routes in the project. Check for:
- React Router: look in `App.jsx`, `App.tsx`, or a routes config file
- Next.js: scan `pages/` or `app/` directory
- Static HTML: scan `*.html` files
- Route data files: look for arrays of route objects

Build a routes array from what you find.

#### Generate `tests/a11y.spec.js`

Create a test file that:
1. Imports `@playwright/test` and `@axe-core/playwright`
2. Lists all discovered routes
3. For each route, runs axe-core with tags `['wcag2a', 'wcag2aa', 'wcag22aa', 'best-practice']`
4. Formats violations into readable error messages showing the element HTML, the rule that failed, and a help URL
5. Includes structural tests: keyboard trap detection, skip link verification, heading hierarchy, and landmark checks

Here's the pattern for the axe scan:

```js
for (const route of routes) {
  test(`${route.name} has no axe violations`, async ({ page }) => {
    await page.goto(route.path)
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa', 'best-practice'])
      .analyze()

    const violations = results.violations.map((v) => {
      const nodes = v.nodes.map((n) => `    ${n.html.substring(0, 120)}`).join('\n')
      return `[${v.impact}] ${v.id}: ${v.description}\n  Help: ${v.helpUrl}\n  Nodes (${v.nodes.length}):\n${nodes}`
    })

    expect(
      results.violations,
      `${violations.length} violations on ${route.path}:\n\n${violations.join('\n\n')}`
    ).toHaveLength(0)
  })
}
```

#### Add npm script

Add to `package.json`:
```json
"test:a11y": "npx playwright test"
```

### Phase 3: Run the tests

```bash
npx playwright test --reporter=list
```

If the dev server needs a clean `.vite` cache (EPERM errors), delete `.vite` from `node_modules` first. If you're in a sandboxed environment where the mounted filesystem won't allow that, copy the project to a local temp directory and run from there.

**Read the full output carefully.** The test runner will report:
- Total tests, passed, failed
- For each failure: the axe rule ID, severity, affected elements, and a Deque University help URL

### Phase 4: Fix failures

This is where the real value is. For each failing test:

1. **Identify the root cause** from the error message. Common patterns:

   | axe rule ID | Typical cause | Fix approach |
   |---|---|---|
   | `color-contrast` | Text color too close to background | Adjust CSS custom properties or specific color values. Calculate contrast using relative luminance formula. Target 4.5:1 for normal text, 3:1 for large text (18pt+ or 14pt bold+). |
   | `landmark-unique` | Duplicate landmarks with same label | Ensure each landmark has a unique `aria-label` or `aria-labelledby`. |
   | `heading-order` | Skipped heading levels (h1 → h3) | Fix heading hierarchy. Sidebar/nav headings should use `div` not `h2`/`h3` if they appear before main content. |
   | `button-name` | Button without accessible name | Add `aria-label` or visible text content. |
   | `link-name` | Link without accessible name | Add `aria-label` or visible text content. |
   | `image-alt` | Image missing alt text | Add descriptive `alt` attribute. |
   | `aria-required-attr` | ARIA role missing required attributes | Add the required attributes (e.g., `aria-expanded` for accordion buttons). |

2. **Apply the fix** to the source code. Be precise — edit the specific CSS property or JSX element.

3. **For color-contrast failures**, always do the math:
   - Extract the foreground and background hex colors from the error message
   - Calculate relative luminance: `L = 0.2126*R + 0.7152*G + 0.0722*B` (after linearizing sRGB)
   - Calculate contrast ratio: `(L_lighter + 0.05) / (L_darker + 0.05)`
   - If using CSS custom properties, trace them back to their `:root` definitions
   - Consider fixing the design token itself if many elements use it — one fix for many violations
   - Verify the new color passes against ALL backgrounds it appears on

### Phase 5: Re-run and verify

After applying fixes:

```bash
npx playwright test --reporter=list
```

If failures remain, go back to Phase 4. Repeat until:
- **Zero violations** on all routes
- **All structural tests pass** (keyboard, skip link, headings, landmarks)

### Phase 6: Report results

When the suite is clean, report:
- Total tests passed
- What was fixed (brief summary of changes)
- Any manual testing recommendations (things axe-core can't catch automatically)

## Things axe-core cannot catch

Remind the user that automated testing catches roughly 30-50% of WCAG issues. These still need human review:

- **Meaningful alt text** — axe checks that `alt` exists, not that it's good
- **Logical reading order** — requires human judgment
- **Focus management on route changes** — axe doesn't navigate between pages
- **Screen reader announcement quality** — needs real AT testing
- **Cognitive load and plain language** — subjective
- **Keyboard interaction patterns** — axe checks basic focus, not full interaction flow
- **Content reflow at 400% zoom** — needs visual inspection
- **Captions and audio descriptions** — needs human review of media

## Contrast calculation reference

When you need to manually verify contrast:

```python
def srgb_to_linear(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def luminance(r, g, b):
    return 0.2126 * srgb_to_linear(r) + 0.7152 * srgb_to_linear(g) + 0.0722 * srgb_to_linear(b)

def contrast_ratio(l1, l2):
    lighter, darker = max(l1, l2), min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)
```

WCAG thresholds:
- **4.5:1** for normal text (< 18pt or < 14pt bold)
- **3:1** for large text (≥ 18pt or ≥ 14pt bold)
- **3:1** for non-text elements (borders, icons, form controls)
