import ExamplePair from '../../components/ExamplePair'
import PageSwitcher from '../../components/PageSwitcher'

// Icon components
function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="6" />
      <path d="M14 14l4 4" />
    </svg>
  )
}

// Good example: Consistent button labels
function GoodExample() {
  const styles = {
    container: {
      background: 'var(--color-surface-raised)',
      border: '2px solid var(--color-good-border)',
      borderRadius: '8px',
      overflow: 'hidden',
    },
    header: {
      background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
      padding: '16px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontSize: '16px',
      fontWeight: '600',
      color: 'var(--color-text)',
    },
    searchButton: {
      padding: '8px 12px',
      background: 'transparent',
      border: '1px solid var(--color-border)',
      borderRadius: '6px',
      color: 'var(--color-text-muted)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '13px',
      fontWeight: '500',
      transition: 'all 150ms ease',
      fontFamily: 'var(--font-sans)',
    },
    status: {
      marginTop: '16px',
      padding: '12px',
      background: 'rgba(74, 222, 128, 0.1)',
      border: '1px solid rgba(74, 222, 128, 0.3)',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#4ade80',
    },
  }

  const pageData = [
    {
      id: 'page1',
      title: 'Products',
      description: 'View all products page — the Search button here is labeled "Search".',
      note: 'Both pages use identical terminology for the same function.',
    },
    {
      id: 'page2',
      title: 'Browse',
      description: 'Browse categories page — the Search button here is also labeled "Search".',
      note: 'Both pages use identical terminology for the same function.',
    },
  ]

  const tabsData = pageData.map((page) => ({
    id: page.id,
    label: page.title,
    content: (
      <div>
        <div style={styles.header}>
          <h3 style={styles.title}>{page.title}</h3>
          <button
            className="consistentid-btn"
            style={styles.searchButton}
            onMouseEnter={(e) => (e.target.style.background = 'var(--color-surface-overlay)')}
            onMouseLeave={(e) => (e.target.style.background = 'transparent')}
            aria-label="Search"
          >
            <SearchIcon />
            <span>Search</span>
          </button>
        </div>

        <div style={{ padding: '20px' }}>
          <p style={{ color: 'var(--color-text)', marginBottom: '12px', fontSize: '14px' }}>
            {page.description}
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>
            {page.note}
          </p>

          <div style={styles.status}>
            ✓ <strong>Consistent identification:</strong> The search function is called
            "Search" on both pages. Users learn once, and that knowledge applies everywhere.
          </div>
        </div>
      </div>
    ),
  }))

  return (
    <div style={styles.container}>
      <PageSwitcher label="Page simulator" pages={tabsData} />
    </div>
  )
}

// Bad example: Same function, different names
function BadExample() {
  const styles = {
    container: {
      background: 'var(--color-surface-raised)',
      border: '2px solid var(--color-bad-border)',
      borderRadius: '8px',
      overflow: 'hidden',
    },
    header: {
      background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
      padding: '16px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontSize: '16px',
      fontWeight: '600',
      color: 'var(--color-text)',
    },
    actionButton: {
      padding: '8px 12px',
      background: 'transparent',
      border: '1px solid var(--color-border)',
      borderRadius: '6px',
      color: 'var(--color-text-muted)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '13px',
      fontWeight: '500',
      transition: 'all 150ms ease',
      fontFamily: 'var(--font-sans)',
    },
    warning: {
      marginTop: '16px',
      padding: '12px',
      background: 'rgba(239, 68, 68, 0.1)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#f87171',
    },
    labelNote: {
      fontSize: '11px',
      color: '#94a3b8',
      fontWeight: '600',
      marginTop: '8px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
  }

  const pageData = [
    {
      id: 'page1',
      title: 'Products',
      buttonLabel: 'Search',
      description: 'Page 1: The search function is labeled "Search".',
    },
    {
      id: 'page2',
      title: 'Catalog',
      buttonLabel: 'Find',
      description: 'Page 2: The same search function is labeled "Find".',
    },
    {
      id: 'page3',
      title: 'Store',
      buttonLabel: 'Look up',
      description: 'Page 3: The same search function is labeled "Look up".',
    },
  ]

  const tabsData = pageData.map((page) => ({
    id: page.id,
    label: page.title,
    content: (
      <div>
        <div style={styles.header}>
          <h3 style={styles.title}>{page.title}</h3>
          <button
            className="consistentid-btn"
            style={styles.actionButton}
            onMouseEnter={(e) => (e.target.style.background = 'var(--color-surface-overlay)')}
            onMouseLeave={(e) => (e.target.style.background = 'transparent')}
          >
            <SearchIcon />
            <span>{page.buttonLabel}</span>
          </button>
        </div>

        <div style={styles.labelNote}>
          Button label: {page.buttonLabel}
        </div>

        <div style={{ padding: '20px' }}>
          <p style={{ color: 'var(--color-text)', marginBottom: '12px', fontSize: '14px' }}>
            {page.description}
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>
            All three pages have the same search icon and functionality, but each uses a
            different label!
          </p>

          <div style={styles.warning}>
            × <strong>Inconsistent identification:</strong> The same function has different
            names on different pages (Search vs. Find vs. Look up). Users can't benefit from
            learning once—they must relearn the function on each page.
          </div>
        </div>
      </div>
    ),
  }))

  return (
    <div style={styles.container}>
      <PageSwitcher label="Page simulator" pages={tabsData} />
    </div>
  )
}

export default function ConsistentIdentification() {
  const description =
    'Components with the same function must use the same name, label, and visual design across all pages. If a button performs a search on one page and is labeled "Search," it must be labeled "Search" everywhere, not "Find" or "Look up." This consistency helps users recognize functionality and apply learned knowledge across your entire site.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Users learn how to use websites through repetition and pattern recognition. They
        discover that the icon with a magnifying glass means "search." They learn that
        when they click the search button, they can look for products. They apply this
        knowledge every time they encounter a magnifying glass icon.
      </p>

      <p style={{ marginBottom: '16px' }}>
        When the same function has different names on different pages (Search, Find, Look
        up), users cannot apply their learned knowledge. They must re-evaluate the
        function's purpose on every page. This is especially problematic for users with
        cognitive disabilities, who may struggle with such inconsistencies.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        A person with dyslexia has learned that "Search" means the lookup function. If
        page two uses "Find" instead, they may not immediately recognize that "Find"
        performs the same action. They might miss the function entirely or waste time
        trying to understand why "Find" is different from "Search."
      </p>

      <p style={{ marginBottom: '16px' }}>
        A screen reader user has memorized: "the search function is the first button."
        When page two rearranges components and changes the label to "Find," the user's
        mental model breaks down. They must re-explore the page to understand the new
        layout.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A non-native English speaker who learned that "search" means the lookup function
        may not understand "find" or "look up" convey the same meaning. Consistent
        terminology reduces cognitive load for all users, especially those with language
        barriers.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        What Consistency Requires
      </h3>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Same text label: "Search" everywhere, not "Search" then "Find"</li>
        <li>Same visual design: icon, color, size, position (within reasonable limits)</li>
        <li>Same function: if one "Search" filters products, all "Search" buttons filter</li>
        <li>Same accessibility markup: ARIA labels, descriptions, roles</li>
      </ul>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Design System Best Practices
      </h3>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>
          Create a component library with standardized buttons (Search, Add, Delete, etc.)
        </li>
        <li>Document the exact label text for common functions</li>
        <li>Enforce consistent naming in design reviews and code reviews</li>
        <li>
          Use design tokens for colors, sizes, and spacing so visual design is consistent
        </li>
        <li>When renaming a function, update it everywhere immediately</li>
      </ul>

      <p style={{ marginTop: '24px' }}>
        Remember: <strong>consistency makes sites easier to learn and use for everyone</strong>.
        Users with cognitive disabilities benefit most from this predictability.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G197',
      description:
        'Using labels, names, and text alternatives consistently for content that has the same functionality — the foundational technique.',
    },
    {
      id: 'F31',
      description:
        'Failure due to using two different labels for the same function in different parts of a web page.',
    },
    {
      id: 'G138',
      description:
        'Using semantic markup whenever color cues are used — reinforces consistent identification through structure, not just naming.',
    },
  ]

  const goodCode = `// Use a reusable SearchButton component
export const SearchButton = ({ onClick }) => (
  <button onClick={onClick} aria-label="Search">
    <SearchIcon />
    Search
  </button>
)

// Use on all pages with the same label and appearance
export function ProductsPage() {
  return (
    <>
      <SearchButton onClick={handleSearch} />
      {/* products */}
    </>
  )
}

export function CatalogPage() {
  return (
    <>
      <SearchButton onClick={handleSearch} />
      {/* catalog items */}
    </>
  )
}`

  const badCode = `// WRONG: Same function, inconsistent labels

export function ProductsPage() {
  return (
    <button onClick={handleSearch}>
      <SearchIcon />
      Search
    </button>
  )
}

export function CatalogPage() {
  return (
    <button onClick={handleSearch}>
      <SearchIcon />
      Find
    </button>
  )
}

export function StorePage() {
  return (
    <button onClick={handleSearch}>
      <SearchIcon />
      Look up
    </button>
  )
}`

  return (
    <>
      <style>{`
        .consistentid-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <ExamplePair
        criterion="3.2.4"
        testing="manual"
        level="AA"
        title="Consistent Identification"
        principle="Understandable"
        description={description}
        goodExample={<GoodExample />}
        badExample={<BadExample />}
        goodCode={goodCode}
        badCode={badCode}
        whyItMatters={whyItMatters}
        techniques={techniques}
        relatedCriteria={[
          {
            criterion: '3.2.3',
            path: '/understandable/consistent-navigation',
            label: 'Consistent Navigation',
            reason: 'Same consistency principle',
          },
        ]}
      />
    </>
  )
}
