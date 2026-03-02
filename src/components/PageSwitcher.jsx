import { useState } from 'react'
import styles from './PageSwitcher.module.css'

/**
 * Simple page switcher for demo purposes.
 * NOT a tablist — this simulates navigating between pages.
 * All buttons remain in the natural tab order (no arrow key navigation).
 * Use this when the UI represents page navigation, not a tab panel.
 */
export default function PageSwitcher({ label, pages = [], defaultPage = null }) {
  const [activePageId, setActivePageId] = useState(defaultPage || pages[0]?.id || null)
  const activePage = pages.find((p) => p.id === activePageId)

  return (
    <div className={styles.container}>
      <div role="group" aria-label={label} className={styles.nav}>
        {pages.map((page) => {
          const isActive = page.id === activePageId
          return (
            <button
              key={page.id}
              onClick={() => setActivePageId(page.id)}
              className={`${styles.navButton} ${isActive ? styles.active : ''}`}
              aria-pressed={isActive}
            >
              {page.label}
            </button>
          )
        })}
      </div>

      {activePage && (
        <div className={styles.panel}>
          {activePage.content}
        </div>
      )}
    </div>
  )
}
