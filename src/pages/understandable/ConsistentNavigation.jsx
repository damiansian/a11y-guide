import ExamplePair from '../../components/ExamplePair'
import PageSwitcher from '../../components/PageSwitcher'

// Good example: Navigation in same order across pages
function GoodExample() {
  const navItems = ['Home', 'Products', 'About', 'Contact']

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
    },
    nav: {
      display: 'flex',
      gap: '0px',
      flexWrap: 'wrap',
    },
    navItem: {
      padding: '10px 16px',
      background: 'transparent',
      border: 'none',
      borderBottom: '3px solid transparent',
      color: 'var(--color-text-muted)',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 150ms ease',
      fontFamily: 'var(--font-sans)',
    },
    navItemActive: {
      color: 'var(--color-primary)',
      borderBottomColor: 'var(--color-primary)',
      background: 'rgba(56, 189, 248, 0.05)',
    },
    pageTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: 'var(--color-text)',
      marginBottom: '12px',
    },
    pageText: {
      fontSize: '14px',
      color: 'var(--color-text)',
      lineHeight: '1.6',
      marginBottom: '16px',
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

  const pages = {
    home: {
      title: 'Home',
      content: 'Welcome to our site. The navigation menu above appears in the same order on every page.',
    },
    products: {
      title: 'Products',
      content: 'Browse our products. Notice the navigation menu is still Home → Products → About → Contact.',
    },
    about: {
      title: 'About Us',
      content: 'Learn about our company. The navigation order never changes across pages.',
    },
    contact: {
      title: 'Contact',
      content: 'Get in touch with us. The consistent navigation helps users navigate with confidence.',
    },
  }

  const pageKeys = ['home', 'products', 'about', 'contact']

  const tabsData = pageKeys.map((key, idx) => ({
    id: key,
    label: navItems[idx],
    content: (
      <div style={{ padding: '20px', minHeight: '200px' }}>
        <h3 style={styles.pageTitle}>
          {pages[key].title}
        </h3>
        <p style={styles.pageText}>
          {pages[key].content}
        </p>

        <div style={styles.status}>
          ✓ <strong>Consistent navigation:</strong> The menu order is identical across
          all pages. Users can predict where navigation items are located.
        </div>
      </div>
    ),
  }))

  return (
    <div style={styles.container}>
      <PageSwitcher label="Good example navigation" pages={tabsData} />
    </div>
  )
}

// Bad example: Navigation order changes between pages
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
    },
    pageTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: 'var(--color-text)',
      marginBottom: '12px',
    },
    pageText: {
      fontSize: '14px',
      color: 'var(--color-text)',
      lineHeight: '1.6',
      marginBottom: '16px',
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
  }

  const pageData = [
    {
      id: 'page1',
      title: 'Page 1 (Sort, Filter, List)',
      navItems: ['Sort', 'Filter', 'List', 'Help'],
      description: 'Navigation order: Sort → Filter → List → Help',
    },
    {
      id: 'page2',
      title: 'Page 2 (List, Sort, Filter)',
      navItems: ['List', 'Sort', 'Filter', 'Help'],
      description: 'Navigation order: List → Sort → Filter → Help. Wait, it changed!',
    },
    {
      id: 'page3',
      title: 'Page 3 (Filter, List, Sort)',
      navItems: ['Filter', 'List', 'Sort', 'Help'],
      description: 'Navigation order: Filter → List → Sort → Help. It changed again!',
    },
    {
      id: 'page4',
      title: 'Page 4 (Help, Sort, Filter, List)',
      navItems: ['Help', 'Sort', 'Filter', 'List'],
      description: 'Navigation order: Help → Sort → Filter → List. Completely rearranged!',
    },
  ]

  const tabsData = pageData.map((page) => ({
    id: page.id,
    label: page.navItems[0],
    content: (
      <div style={{ padding: '20px', minHeight: '200px' }}>
        <h3 style={styles.pageTitle}>
          {page.title}
        </h3>
        <p style={styles.pageText}>
          {page.description}
        </p>

        <div style={styles.warning}>
          × <strong>Inconsistent navigation:</strong> Click through the pages. Each page
          has the navigation items in a different order! Users can't predict where items
          will be, forcing them to carefully examine every page.
        </div>
      </div>
    ),
  }))

  return (
    <div style={styles.container}>
      <PageSwitcher label="Bad example navigation" pages={tabsData} />
    </div>
  )
}

export default function ConsistentNavigation() {
  const description =
    'Navigational components that appear repeatedly across multiple pages must appear in the same relative order each time. If navigation changes between pages, users become confused and must examine each page carefully. Consistency allows users to predict where navigation elements will be, enabling faster and more confident navigation.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Users develop mental models of how websites work. When they visit the first page,
        they learn that "Products" appears as the second item in the navigation menu.
        They expect this to remain true on every subsequent page. When navigation
        rearranges, users waste time looking for items they previously knew where to
        find.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This problem is especially severe for users with cognitive disabilities who rely
        on predictable structure to navigate efficiently. Screen reader users build
        keyboard navigation strategies based on consistent item order. When order changes,
        these strategies break down, significantly increasing cognitive load and navigation
        time.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        A person with ADHD or dyslexia relies on consistent navigation to quickly find
        information without becoming disoriented. When a website rearranges menu items on
        different pages, they must relearn the structure each time, dramatically
        increasing frustration and errors.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A screen reader user has memorized keyboard shortcuts: "Press 1 for Home, 2 for
        Products." If navigation changes, these shortcuts become invalid. They must
        manually explore each page to find items.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A mobile user with motor disabilities uses eye-tracking. They've learned to
        target the exact position of buttons. Inconsistent navigation requires them to
        recalibrate eye-tracking controls on every page.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        What Consistency Means
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Items don't need to be in alphabetical order or any specific order. They just need
        to be <strong>in the same order every time</strong>. A site that always uses:
      </p>
      <pre
        style={{
          background: 'var(--color-surface)',
          padding: '12px',
          borderRadius: '6px',
          overflow: 'auto',
          fontSize: '13px',
          marginBottom: '16px',
          color: '#cbd5e1',
        }}
      >
        Home → Products → Pricing → About → Contact
      </pre>
      <p style={{ marginBottom: '16px' }}>
        ...passes 3.2.3, even if that order seems arbitrary. What matters is consistency.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Practical Tips
      </h3>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Define navigation order in a design system or pattern library</li>
        <li>Use a reusable navigation component across all pages</li>
        <li>Test navigation order across all major page types</li>
        <li>If you must change order for specific contexts, document it and warn users</li>
        <li>Ensure consistency in multi-step forms and dialogs</li>
      </ul>

      <p style={{ marginTop: '24px' }}>
        Remember: <strong>consistency reduces cognitive load and makes sites more usable for everyone</strong>.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G61',
      description:
        'Presenting repeated components in the same relative order each time they appear — the core technique for consistent navigation.',
    },
    {
      id: 'PDF20',
      description:
        'Using the Order key to define logical reading order in PDFs (when applicable).',
    },
  ]

  const goodCode = `// Navigation component reused on all pages
const MainNav = () => (
  <nav>
    <a href="/">Home</a>
    <a href="/products">Products</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
)

// Every page includes this component in the same order
export function HomePage() {
  return (
    <Layout>
      <MainNav />
      {/* page content */}
    </Layout>
  )
}

export function ProductsPage() {
  return (
    <Layout>
      <MainNav />
      {/* page content */}
    </Layout>
  )
}`

  const badCode = `// WRONG: Navigation order differs between pages

export function HomePage() {
  return (
    <nav>
      <a href="/">Home</a>
      <a href="/products">Products</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  )
}

export function ProductsPage() {
  return (
    <nav>
      <a href="/products">Products</a>
      <a href="/about">About</a>
      <a href="/">Home</a>
      <a href="/contact">Contact</a>
    </nav>
  )
}`

  return (
    <>
      <style>{`
        .consistentnav-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <ExamplePair
        criterion="3.2.3"
        testing="manual"
        level="AA"
        title="Consistent Navigation"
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
            criterion: '3.2.4',
            path: '/understandable/consistent-identification',
            label: 'Consistent Identification',
            reason: 'Same consistency principle',
          },
          {
            criterion: '3.2.6',
            path: '/understandable/consistent-help',
            label: 'Consistent Help',
            reason: 'Help order consistency',
          },
        ]}
      />
    </>
  )
}
