import { useState, useMemo, useCallback, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { topicGroups, principleColors } from '../data/topics'
import styles from './Sidebar.module.css'

// Group topics by principle — flatten guidelines into a single criteria list
const principles = ['Perceivable', 'Operable', 'Understandable', 'Robust']
const principleData = principles.map((name) => {
  const guidelines = topicGroups.filter((g) => g.principle === name)
  const items = guidelines.flatMap((g) => g.items)
  return { name, color: principleColors[name], items }
})

export default function Sidebar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState('all')

  // Default: expand the principle that contains the current page
  const currentPrinciple = principleData.find((p) =>
    p.items.some((item) => item.path === location.pathname)
  )

  const [expandedPrinciples, setExpandedPrinciples] = useState(
    () => new Set(currentPrinciple ? [currentPrinciple.name] : ['Perceivable'])
  )

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [mobileOpen])

  const togglePrinciple = useCallback((name) => {
    setExpandedPrinciples((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }, [])

  const expandAll = useCallback(() => {
    setExpandedPrinciples(new Set(principles))
  }, [])

  const collapseAll = useCallback(() => {
    setExpandedPrinciples(new Set())
  }, [])

  // Filter logic
  const filteredPrinciples = useMemo(() => {
    const query = search.toLowerCase().trim()
    const isSearching = !!query
    const isLevelFiltering = levelFilter !== 'all'

    return principleData
      .map((principle) => {
        const filteredItems = principle.items.filter((item) => {
          if (isLevelFiltering && item.level !== levelFilter) return false
          if (isSearching) {
            return (
              item.label.toLowerCase().includes(query) ||
              item.criterion.includes(query) ||
              principle.name.toLowerCase().includes(query)
            )
          }
          return true
        })
        return { ...principle, items: filteredItems }
      })
      .filter((p) => p.items.length > 0)
  }, [search, levelFilter])

  const isFiltered = search || levelFilter !== 'all'
  const totalVisible = filteredPrinciples.reduce(
    (sum, p) => sum + p.items.length,
    0
  )
  const totalAll = principleData.reduce((sum, p) => sum + p.items.length, 0)

  // When searching, auto-expand everything so results are visible
  const effectiveExpandedPrinciples = isFiltered
    ? new Set(filteredPrinciples.map((p) => p.name))
    : expandedPrinciples

  const principleId = (name) => `principle-${name.toLowerCase()}`

  return (
    <>
      <button
        className={styles.mobileToggle}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-expanded={mobileOpen}
        aria-controls="sidebar-nav"
        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
      >
        <span className={styles.hamburger} aria-hidden="true">
          {mobileOpen ? '✕' : '☰'}
        </span>
      </button>

      <nav
        id="sidebar-nav"
        aria-label="WCAG criteria"
        className={`${styles.sidebar} ${mobileOpen ? styles.open : ''}`}
      >
        {/* ── Logo ── */}
        <div className={styles.logo}>
          <NavLink to="/" className={styles.logoLink} onClick={() => setMobileOpen(false)}>
            <div className={styles.logoMark}>A11y</div>
            <div>
              <div className={styles.logoTitle}>The A11y Guide</div>
              <div className={styles.logoSub}>WCAG 2.2 Interactive Reference</div>
            </div>
          </NavLink>
        </div>

        {/* ── Search ── */}
        <div className={styles.searchBox}>
          <svg
            className={styles.searchIcon}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search criteria..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search WCAG criteria"
          />
          {search && (
            <button
              className={styles.clearButton}
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Level Filter ── */}
        <div className={styles.filterBar} role="radiogroup" aria-label="Filter by conformance level">
          {['all', 'A', 'AA'].map((value) => (
            <button
              key={value}
              className={`${styles.filterButton} ${levelFilter === value ? styles.filterActive : ''}`}
              onClick={() => setLevelFilter(value)}
              role="radio"
              aria-checked={levelFilter === value}
            >
              {value === 'all' ? 'All' : `Level ${value}`}
            </button>
          ))}
        </div>

        {/* ── Expand/Collapse All + Result Count ── */}
        <div className={styles.toolBar}>
          {isFiltered ? (
            <span className={styles.resultCount} aria-live="polite">
              {totalVisible} of {totalAll} criteria
            </span>
          ) : (
            <span className={styles.resultCount}>{totalAll} criteria</span>
          )}
          {!isFiltered && (
            <div className={styles.expandControls}>
              <button
                className={styles.expandButton}
                onClick={expandAll}
                aria-label="Expand all sections"
                title="Expand all"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="12" height="12" rx="2" />
                  <line x1="8" y1="5" x2="8" y2="11" />
                  <line x1="5" y1="8" x2="11" y2="8" />
                </svg>
              </button>
              <button
                className={styles.expandButton}
                onClick={collapseAll}
                aria-label="Collapse all sections"
                title="Collapse all"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="12" height="12" rx="2" />
                  <line x1="5" y1="8" x2="11" y2="8" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* ── POUR Accordion Navigation ── */}
        <div>
          {filteredPrinciples.length === 0 ? (
            <div className={styles.noResults}>No criteria match your search.</div>
          ) : (
            filteredPrinciples.map((principle) => {
              const isPrincipleOpen = effectiveExpandedPrinciples.has(principle.name)
              const pId = principleId(principle.name)

              return (
                <div key={principle.name} className={styles.principleGroup} role="group" aria-labelledby={`${pId}-heading`}>
                  <div className={styles.principleHeading} id={`${pId}-heading`}>
                    <button
                      className={styles.principleToggle}
                      onClick={() => togglePrinciple(principle.name)}
                      aria-expanded={isPrincipleOpen}
                      aria-controls={`${pId}-content`}
                      style={{ '--principle-color': principle.color }}
                    >
                      <svg
                        className={`${styles.chevron} ${isPrincipleOpen ? styles.chevronOpen : ''}`}
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M4.5 2l4 4-4 4" />
                      </svg>
                      <span className={styles.principleName}>{principle.name}</span>
                      <span className={styles.principleCount}>{principle.items.length}</span>
                    </button>
                  </div>

                  {isPrincipleOpen && (
                    <ul id={`${pId}-content`} className={styles.navList}>
                      {principle.items.map((item) => (
                        <li key={item.path}>
                          <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                              `${styles.navLink}${isActive ? ` ${styles.active}` : ''}`
                            }
                            onClick={() => setMobileOpen(false)}
                          >
                            <span className={styles.criterion}>{item.criterion}</span>
                            <span className={styles.label}>{item.label}</span>
                            <span
                              className={styles.level}
                              style={{
                                background:
                                  item.level === 'A'
                                    ? 'var(--color-level-a)'
                                    : 'var(--color-level-aa)',
                              }}
                            >
                              {item.level}
                            </span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })
          )}
        </div>
      </nav>

      {mobileOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setMobileOpen(false)}
          role="presentation"
          aria-hidden="true"
        />
      )}
    </>
  )
}
