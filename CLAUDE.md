# The A11y Guide — Project Context

## Project Goal
Build a comprehensive, interactive WCAG 2.2 Level AA reference website covering all 56 Level A and AA success criteria with working, testable good/bad examples.

## Business Model
Free educational content, monetized with ads. High organic SEO traffic is essential.

## Design Direction
- **Dark theme** inspired by CaptionAssist.com
- **Left sidebar** navigation grouped by principle and guideline
- **Side-by-side** good/bad examples on each criterion page
- **Principle colors**: Perceivable (blue/cyan), Operable (orange), Understandable (green), Robust (purple)
- Inter font for UI, JetBrains Mono for code

## Tech Stack
- React 19 with hooks (no TypeScript, vanilla JSX)
- Vite 5 for build tooling
- React Router v7 for routing
- CSS Modules for component styling
- CSS custom properties for theming (defined in `src/index.css`)
- No external UI libraries — all components hand-built

## Project Structure
```
a11y-guide/
├── src/
│   ├── main.jsx              — App entry point
│   ├── App.jsx               — Route definitions (auto-generated from topics data)
│   ├── index.css             — Design system tokens and global styles
│   ├── components/
│   │   ├── Layout.jsx        — Sidebar + main content wrapper with skip link
│   │   ├── Sidebar.jsx       — Navigation (mobile-responsive with hamburger)
│   │   ├── ExamplePair.jsx   — Reusable good/bad example card layout
│   │   └── PlaceholderPage.jsx — "Coming Soon" page for unbuilt criteria
│   ├── data/
│   │   └── topics.js         — All 56 criteria, grouped by principle/guideline
│   └── pages/
│       ├── Home.jsx          — Landing page with all criteria listed
│       ├── perceivable/      — Pages for 1.x criteria
│       ├── operable/         — Pages for 2.x criteria
│       ├── understandable/   — Pages for 3.x criteria
│       └── robust/           — Pages for 4.x criteria
└── CLAUDE.md
```

## Key Patterns

### Adding a new criterion page
1. Create a new component in the appropriate `pages/` subfolder
2. Import and use `ExamplePair` from `../../components/ExamplePair`
3. The route is auto-generated from `data/topics.js` — just swap the `PlaceholderPage` for your real component in `App.jsx`
4. ExamplePair accepts: `criterion`, `level`, `title`, `principle`, `description`, `goodExample`, `badExample`, `goodCode`, `badCode`, `whyItMatters`, `techniques`

### ExamplePair props
- `goodExample` / `badExample` — React elements (the interactive demo)
- `goodCode` / `badCode` — String (the simplified HTML shown in code panel)
- `whyItMatters` — React element or string (the educational explanation)
- `techniques` — Array of `{ id: 'G57', description: '...' }` for WCAG technique references

### Design tokens
All colors, spacing, typography, and borders use CSS custom properties defined in `src/index.css`. Use these variables, not hardcoded values.

### Styling approach
- Use CSS Modules for component-specific styles
- Inline styles are acceptable for self-contained example components (keeps demos isolated)
- Shared style values come from CSS custom properties

## WCAG Criteria Coverage (56 total)
- **Perceivable (1.x)**: 20 criteria across 4 guidelines
- **Operable (2.x)**: 22 criteria across 5 guidelines
- **Understandable (3.x)**: 14 criteria across 3 guidelines (previously built in Rutgers project)
- **Robust (4.x)**: 2 criteria in 1 guideline

## Available Skills (in `.skills/` folder)
These skills provide specialized guidance when invoked:
- `wcag-researcher` — Deep WCAG research and technique lookup
- `content-writer` — Educational copy and descriptions
- `example-designer` — Interactive demo design specs
- `disability-advocate` — Real-world impact and inclusive language
- `a11y-auditor` — Accessibility compliance review
- `code-reviewer` — React code quality review
- `seo-specialist` — Search optimization
- `product-manager` — Prioritization and requirements
- `legal-compliance` — Privacy policy, terms, ad compliance

## Quality Standards
- Every page must be accessible itself (practice what we preach)
- Skip navigation link is implemented
- Focus management on route changes
- All interactive examples must work with keyboard alone
- Bad examples must not break the page's own accessibility
- Content must be substantial enough for ad placement (800+ words per criterion page)
