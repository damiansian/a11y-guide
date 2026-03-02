import { useState, useRef, useCallback } from 'react'
import styles from './Tabs.module.css'

export default function Tabs({ label, tabs = [], defaultTab = null }) {
  const [activeTabId, setActiveTabId] = useState(defaultTab || tabs[0]?.id || null)
  const tabRefs = useRef({})

  // Find the active tab object and index
  const activeTabIndex = tabs.findIndex((tab) => tab.id === activeTabId)
  const activeTab = tabs[activeTabIndex]

  // Handle keyboard navigation (Right, Left, Home, End arrows)
  const handleTabKeyDown = useCallback(
    (event) => {
      let newIndex = activeTabIndex
      let shouldActivate = false

      switch (event.key) {
        case 'ArrowRight':
          newIndex = (activeTabIndex + 1) % tabs.length
          shouldActivate = true
          event.preventDefault()
          break
        case 'ArrowLeft':
          newIndex = (activeTabIndex - 1 + tabs.length) % tabs.length
          shouldActivate = true
          event.preventDefault()
          break
        case 'Home':
          newIndex = 0
          shouldActivate = true
          event.preventDefault()
          break
        case 'End':
          newIndex = tabs.length - 1
          shouldActivate = true
          event.preventDefault()
          break
        default:
          break
      }

      if (shouldActivate) {
        const newTabId = tabs[newIndex].id
        setActiveTabId(newTabId)
        // Focus the newly activated tab
        setTimeout(() => {
          tabRefs.current[newTabId]?.focus()
        }, 0)
      }
    },
    [activeTabIndex, tabs]
  )

  // Handle Tab key: move focus from tab to panel
  const handleTabKeyDownForFocus = useCallback((event) => {
    if (event.key === 'Tab' && !event.shiftKey) {
      // Allow natural Tab behavior to move to the panel
      // The panel is the next focusable element after the tabs
    }
  }, [])

  // Click handler for tab selection
  const handleTabClick = useCallback((tabId) => {
    setActiveTabId(tabId)
  }, [])

  return (
    <div className={styles.container}>
      {/* ── Tab List ── */}
      <div
        role="tablist"
        aria-label={label}
        className={styles.tablist}
        onKeyDown={handleTabKeyDown}
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTabId
          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) {
                  tabRefs.current[tab.id] = el
                }
              }}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleTabClick(tab.id)}
              onKeyDown={handleTabKeyDownForFocus}
              className={`${styles.tab} ${isActive ? styles.active : ''}`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* ── Tab Panel ── */}
      {activeTab && (
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          id={`panel-${activeTab.id}`}
          tabIndex={0}
          className={styles.panel}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  )
}
