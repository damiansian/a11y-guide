import { useState, useEffect } from 'react'
import ExamplePair from '../../components/ExamplePair'
import PageSwitcher from '../../components/PageSwitcher'

// Chat icon
function ChatIcon() {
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
      <path d="M2 4l8-2 8 2v8l-8 2-8-2V4z" />
      <path d="M10 9v2M10 13v2" />
    </svg>
  )
}

// Good example: Help widget in same position on all pages
function GoodExample() {
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    if (!chatOpen) return
    const handler = (e) => {
      if (e.key === 'Escape') setChatOpen(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [chatOpen])

  const styles = {
    container: {
      background: 'var(--color-surface-raised)',
      border: '2px solid var(--color-good-border)',
      borderRadius: '8px',
      overflow: 'hidden',
      position: 'relative',
      minHeight: '280px',
    },
    pageContent: {
      padding: '20px',
      minHeight: '200px',
    },
    pageTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: 'var(--color-text)',
      marginBottom: '8px',
    },
    pageText: {
      fontSize: '13px',
      color: 'var(--color-text-muted)',
      lineHeight: '1.6',
    },
    helpButton: {
      position: 'absolute',
      bottom: '20px',
      right: '20px',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'var(--color-primary)',
      border: 'none',
      color: '#fff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(56, 189, 248, 0.3)',
      transition: 'all 150ms ease',
      fontSize: '12px',
    },
    helpButtonHover: {
      background: 'var(--color-primary-hover)',
      boxShadow: '0 6px 16px rgba(56, 189, 248, 0.4)',
      transform: 'scale(1.05)',
    },
    helpLabel: {
      position: 'absolute',
      right: '70px',
      bottom: '20px',
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: '6px',
      padding: '8px 12px',
      fontSize: '12px',
      color: 'var(--color-text)',
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
    },
    chatBox: {
      position: 'absolute',
      bottom: '80px',
      right: '20px',
      width: '300px',
      background: 'var(--color-surface-overlay)',
      border: '1px solid var(--color-border)',
      borderRadius: '8px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
      zIndex: 100,
    },
    chatHeader: {
      padding: '12px 16px',
      background: 'var(--color-primary)',
      color: '#fff',
      borderRadius: '8px 8px 0 0',
      fontSize: '13px',
      fontWeight: '600',
    },
    chatContent: {
      padding: '12px 16px',
      fontSize: '12px',
      color: 'var(--color-text)',
      lineHeight: '1.5',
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
      label: 'Pricing',
      title: 'Pricing Plans',
      description: 'Compare our pricing plans. Need help? Look for the blue chat button in the bottom-right corner.',
    },
    {
      id: 'page2',
      label: 'Features',
      title: 'Features Overview',
      description: 'Explore our features. Help is available in the same location on this page.',
    },
    {
      id: 'page3',
      label: 'Docs',
      title: 'Documentation',
      description: 'Read our documentation. The help button is still in the bottom-right corner.',
    },
  ]

  const tabsData = pageData.map((page) => ({
    id: page.id,
    label: page.label,
    content: (
      <div style={styles.pageContent}>
        <h3 style={styles.pageTitle}>{page.title}</h3>
        <p style={styles.pageText}>{page.description}</p>
      </div>
    ),
  }))

  return (
    <div style={styles.container}>
      <PageSwitcher label="Page simulator" pages={tabsData} />

      <button
        className="consistenthelp-btn"
        style={styles.helpButton}
        onClick={() => setChatOpen(!chatOpen)}
        onMouseEnter={(e) => Object.assign(e.target.style, styles.helpButtonHover)}
        onMouseLeave={(e) => {
          e.target.style.background = 'var(--color-primary)'
          e.target.style.boxShadow = '0 4px 12px rgba(56, 189, 248, 0.3)'
          e.target.style.transform = 'scale(1)'
        }}
        aria-label="Open chat help"
        aria-expanded={chatOpen}
      >
        <ChatIcon />
      </button>

      {!chatOpen && (
        <div style={styles.helpLabel}>
          Help available here
        </div>
      )}

      {chatOpen && (
        <div style={styles.chatBox}>
          <div style={styles.chatHeader}>Support Chat</div>
          <div style={styles.chatContent}>
            How can we help? The blue chat button appears in the same position on every
            page.
          </div>
        </div>
      )}

      <div style={styles.status}>
        ✓ <strong>Consistent help placement:</strong> The help widget is in the
        bottom-right corner on all three pages. Users always know where to find help.
      </div>
    </div>
  )
}

// Bad example: Help widget moves around
function BadExample() {
  const [currentPage, setCurrentPage] = useState('page1')
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    if (!chatOpen) return
    const handler = (e) => {
      if (e.key === 'Escape') setChatOpen(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [chatOpen])

  const styles = {
    container: {
      background: 'var(--color-surface-raised)',
      border: '2px solid var(--color-bad-border)',
      borderRadius: '8px',
      overflow: 'hidden',
      position: 'relative',
      minHeight: '280px',
    },
    pageContent: {
      padding: '20px',
      minHeight: '200px',
    },
    pageTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: 'var(--color-text)',
      marginBottom: '8px',
    },
    pageText: {
      fontSize: '13px',
      color: 'var(--color-text-muted)',
      lineHeight: '1.6',
    },
    helpButton: {
      position: 'absolute',
      width: '45px',
      height: '45px',
      borderRadius: '50%',
      background: '#f87171',
      border: 'none',
      color: '#fff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
      transition: 'all 150ms ease',
      fontSize: '12px',
    },
    chatBox: {
      position: 'absolute',
      background: 'var(--color-surface-overlay)',
      border: '1px solid var(--color-border)',
      borderRadius: '8px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
      zIndex: 100,
    },
    chatHeader: {
      padding: '12px 16px',
      background: '#f87171',
      color: '#fff',
      borderRadius: '8px 8px 0 0',
      fontSize: '13px',
      fontWeight: '600',
    },
    chatContent: {
      padding: '12px 16px',
      fontSize: '12px',
      color: 'var(--color-text)',
      lineHeight: '1.5',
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
      label: 'Pricing',
      title: 'Pricing Plans',
      description: 'The help button is in the bottom-right corner on this page.',
      buttonPosition: { bottom: '20px', right: '20px' },
      chatPosition: { bottom: '80px', right: '20px', width: '250px' },
    },
    {
      id: 'page2',
      label: 'Features',
      title: 'Features Overview',
      description: 'On this page, the help button moved to the top-right corner!',
      buttonPosition: { top: '20px', right: '20px' },
      chatPosition: { top: '70px', right: '20px', width: '280px' },
    },
    {
      id: 'page3',
      label: 'Docs',
      title: 'Documentation',
      description: 'On the docs page, the help button is on the left side in the middle.',
      buttonPosition: { top: '50%', left: '20px', transform: 'translateY(-50%)' },
      chatPosition: { top: '50%', left: '80px', transform: 'translateY(-50%)', width: '300px' },
    },
  ]

  // Get current page data
  const currentPageData = pageData.find((p) => p.id === currentPage)

  const tabsData = pageData.map((page) => ({
    id: page.id,
    label: page.label,
    content: (
      <div style={styles.pageContent}>
        <h3 style={styles.pageTitle}>{page.title}</h3>
        <p style={styles.pageText}>{page.description}</p>
      </div>
    ),
  }))

  // Store active page in tabsData by tracking which tab is active
  const handleTabChange = (pageId) => {
    setCurrentPage(pageId)
  }

  return (
    <div style={styles.container}>
      <div
        onKeyDown={(e) => {
          // Manually sync tab changes (since we need to track currentPage)
          const currentIndex = pageData.findIndex((p) => p.id === currentPage)
          if (e.key === 'ArrowRight') {
            const nextId = pageData[(currentIndex + 1) % pageData.length].id
            setCurrentPage(nextId)
          } else if (e.key === 'ArrowLeft') {
            const prevId = pageData[(currentIndex - 1 + pageData.length) % pageData.length].id
            setCurrentPage(prevId)
          }
        }}
      >
        <PageSwitcher
          label="Page simulator"
          pages={tabsData}
          defaultPage="page1"
        />
      </div>

      <button
        className="consistenthelp-btn"
        style={{ ...styles.helpButton, ...currentPageData.buttonPosition }}
        onClick={() => setChatOpen(!chatOpen)}
        onMouseEnter={(e) => {
          e.target.style.opacity = '0.85'
        }}
        onMouseLeave={(e) => {
          e.target.style.opacity = '1'
        }}
        aria-label="Open support chat"
      >
        <ChatIcon />
      </button>

      {chatOpen && (
        <div style={{ ...styles.chatBox, ...currentPageData.chatPosition }}>
          <div style={styles.chatHeader}>Support Chat</div>
          <div style={styles.chatContent}>
            Help button position changes on every page! Users can't predict where to look.
          </div>
        </div>
      )}

      <div style={styles.warning}>
        × <strong>Inconsistent help placement:</strong> The help button is in a different
        position on each page (bottom-right, top-right, left-middle). Users must look
        around to find help every time.
      </div>
    </div>
  )
}

export default function ConsistentHelp() {
  const description =
    'Help mechanisms and support features must be placed in the same relative location each time they appear across pages. If a chat widget appears in the bottom-right corner on one page, it must appear in the bottom-right corner on all pages. Users should not have to hunt for help; they should know exactly where to find it based on learned expectations from previous pages.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Help and support features are often used by people struggling with a website.
        They are already confused or frustrated. Moving the help button to a different
        location on every page means they must now search for help instead of just
        clicking where they know it will be. This compounds frustration and increases
        cognitive load at the exact moment when users need support most.
      </p>

      <p style={{ marginBottom: '16px' }}>
        For users with cognitive disabilities, this inconsistency is especially
        problematic. They may have developed a strategy: "When confused, click the help
        button in the bottom-right corner." If that location changes, their strategy
        breaks down and they must re-explore the interface to find help.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        A person with dyscalculia is filling out a form to calculate taxes. They're
        already stressed. They look for the help button in the bottom-right corner where
        they found it on the previous page. It's not there. They don't find it on the
        current page and give up trying to complete the form, even though help was
        available in a different location.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A screen reader user who is overwhelmed by a page's complexity remembers: "Press
        Alt+H to open the help menu." They expect consistent keyboard shortcuts and
        locations. If help moves or changes its access method, they become lost.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A person with motor disabilities using eye-tracking has calibrated their system
        to target a specific screen location for the help button. If it moves, their
        eye-tracking calibration is now pointing at empty space, and they must recalibrate
        or search for help manually.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        What Consistency Means
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Help mechanisms include:
      </p>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Chat widgets or support buttons</li>
        <li>Help links or "?" icons</li>
        <li>Contact forms or support pages</li>
        <li>Search functionality</li>
        <li>FAQ sections</li>
        <li>Keyboard shortcut assistance</li>
      </ul>

      <p style={{ marginBottom: '16px' }}>
        All of these should appear in the same location on every page where they appear.
        If a page doesn't have help (which is unusual), that's acceptable. But if it does
        exist, location must be consistent.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Implementation Best Practices
      </h3>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Use a shared layout component that includes help mechanisms</li>
        <li>Define help placement in your design system</li>
        <li>Position help prominently but not intrusively (avoid covering content)</li>
        <li>Use consistent styling, icons, and labels for help across all pages</li>
        <li>Document help placement in your design guidelines</li>
        <li>Test multiple page types to ensure consistency</li>
      </ul>

      <p>
        Remember: <strong>consistent help placement removes friction and builds user confidence</strong>.
        Users should be able to find help without thinking about it.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G220',
      description:
        'Providing a mechanism to access help that is in the same relative order on each page — the core technique for consistent help placement.',
    },
  ]

  const goodCode = `// Shared Layout component with consistent help placement
export function Layout({ children }) {
  return (
    <div style={{ position: 'relative' }}>
      <header>{/* navigation */}</header>
      <main>{children}</main>
      <footer>{/* footer */}</footer>
      
      {/* Help widget always in the same position */}
      <HelpChat position="bottom-right" />
    </div>
  )
}

// Use Layout on all pages
export function PricingPage() {
  return (
    <Layout>
      {/* pricing content */}
    </Layout>
  )
}

export function FeaturePage() {
  return (
    <Layout>
      {/* features content */}
    </Layout>
  )
}`

  const badCode = `// WRONG: Help placement varies by page

export function PricingPage() {
  return (
    <>
      {/* pricing content */}
      <HelpChat position="bottom-right" />
    </>
  )
}

export function FeaturePage() {
  return (
    <>
      {/* features content */}
      <HelpChat position="top-right" />
    </>
  )
}

export function DocPage() {
  return (
    <>
      {/* docs content */}
      <HelpChat position="left-middle" />
    </>
  )
}`

  return (
    <>
      <style>{`
        .consistenthelp-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <ExamplePair
        criterion="3.2.6"
        testing="manual"
        level="A"
        title="Consistent Help"
        principle="Understandable"
        description={description}
        goodExample={<GoodExample />}
        badExample={<BadExample />}
        goodCode={goodCode}
        badCode={badCode}
        whyItMatters={whyItMatters}
        techniques={techniques}
      />
    </>
  )
}
