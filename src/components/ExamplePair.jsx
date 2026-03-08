import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import styles from './ExamplePair.module.css'

const wcagSlugs = {
  '1.1.1': 'non-text-content',
  '1.2.1': 'audio-only-and-video-only-prerecorded',
  '1.2.2': 'captions-prerecorded',
  '1.2.3': 'audio-description-or-media-alternative-prerecorded',
  '1.2.4': 'captions-live',
  '1.2.5': 'audio-description-prerecorded',
  '1.3.1': 'info-and-relationships',
  '1.3.2': 'meaningful-sequence',
  '1.3.3': 'sensory-characteristics',
  '1.3.4': 'orientation',
  '1.3.5': 'identify-input-purpose',
  '1.4.1': 'use-of-color',
  '1.4.2': 'audio-control',
  '1.4.3': 'contrast-minimum',
  '1.4.4': 'resize-text',
  '1.4.5': 'images-of-text',
  '1.4.10': 'reflow',
  '1.4.11': 'non-text-contrast',
  '1.4.12': 'text-spacing',
  '1.4.13': 'content-on-hover-or-focus',
  '2.1.1': 'keyboard',
  '2.1.2': 'no-keyboard-trap',
  '2.1.4': 'character-key-shortcuts',
  '2.2.1': 'timing-adjustable',
  '2.2.2': 'pause-stop-hide',
  '2.3.1': 'three-flashes-or-below-threshold',
  '2.4.1': 'bypass-blocks',
  '2.4.2': 'page-titled',
  '2.4.3': 'focus-order',
  '2.4.4': 'link-purpose-in-context',
  '2.4.5': 'multiple-ways',
  '2.4.6': 'headings-and-labels',
  '2.4.7': 'focus-visible',
  '2.4.11': 'focus-not-obscured-minimum',
  '2.4.13': 'focus-appearance',
  '2.5.1': 'pointer-gestures',
  '2.5.2': 'pointer-cancellation',
  '2.5.3': 'label-in-name',
  '2.5.4': 'motion-actuation',
  '2.5.7': 'dragging-movements',
  '2.5.8': 'target-size-minimum',
  '3.1.1': 'language-of-page',
  '3.1.2': 'language-of-parts',
  '3.2.1': 'on-focus',
  '3.2.2': 'on-input',
  '3.2.3': 'consistent-navigation',
  '3.2.4': 'consistent-identification',
  '3.2.6': 'consistent-help',
  '3.3.1': 'error-identification',
  '3.3.2': 'labels-or-instructions',
  '3.3.3': 'error-suggestion',
  '3.3.4': 'error-prevention-legal-financial-data',
  '3.3.7': 'redundant-entry',
  '3.3.8': 'accessible-authentication-minimum',
  '4.1.2': 'name-role-value',
  '4.1.3': 'status-messages',
}

const testingLabels = {
  auto: 'axe-core: detectable',
  partial: 'axe-core: partial',
  manual: 'Manual testing required',
}

export default function ExamplePair({
  criterion,
  level,
  title,
  principle,
  description,
  goodExample,
  badExample,
  goodCode,
  badCode,
  whyItMatters,
  techniques,
  testing,
  relatedCriteria,
}) {
  const [showGoodCode, setShowGoodCode] = useState(false)
  const [showBadCode, setShowBadCode] = useState(false)
  const id = useId()
  const goodCodeId = `${id}-good-code`
  const badCodeId = `${id}-bad-code`

  return (
    <article>
      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.meta}>
          {wcagSlugs[criterion] ? (
            <a
              href={`https://www.w3.org/WAI/WCAG22/Understanding/${wcagSlugs[criterion]}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.criterionBadge}
            >
              WCAG {criterion}
              <svg className={styles.externalIcon} aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span className={styles.srOnly}>(opens in a new window)</span>
            </a>
          ) : (
            <span className={styles.criterionBadge}>WCAG {criterion}</span>
          )}
          <span
            className={styles.levelBadge}
            style={{
              background:
                level === 'A' ? 'var(--color-level-a)' : 'var(--color-level-aa)',
            }}
          >
            Level {level}
          </span>
          {principle && (
            <span className={styles.principleBadge}>{principle}</span>
          )}
          {testing && (
            <span className={`${styles.testingBadge} ${styles[`testing_${testing}`]}`}>
              {testingLabels[testing]}
            </span>
          )}
        </div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </header>

      {/* ── Example Grid ── */}
      <div className={styles.grid}>
        {/* Good */}
        <div className={`${styles.card} ${styles.good}`}>
          <h2 className={styles.cardHeader}>
            <span className={styles.statusDot} aria-hidden="true" />
            Good Example
          </h2>
          <div className={styles.cardBody}>
            {goodExample}
            {goodCode && (
              <div className={styles.codeToggle}>
                <button
                  className={styles.codeButton}
                  onClick={() => setShowGoodCode(!showGoodCode)}
                  aria-expanded={showGoodCode}
                  aria-controls={goodCodeId}
                >
                  {showGoodCode ? '▾ Hide Code' : '▸ Show Code'}
                </button>
                {showGoodCode && (
                  <pre className={styles.codeBlock} id={goodCodeId}>
                    <code>{goodCode}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bad */}
        <div className={`${styles.card} ${styles.bad}`}>
          <h2 className={styles.cardHeader}>
            <span className={styles.statusDot} aria-hidden="true" />
            Bad Example
          </h2>
          <div className={styles.cardBody}>
            {badExample}
            {badCode && (
              <div className={styles.codeToggle}>
                <button
                  className={styles.codeButton}
                  onClick={() => setShowBadCode(!showBadCode)}
                  aria-expanded={showBadCode}
                  aria-controls={badCodeId}
                >
                  {showBadCode ? '▾ Hide Code' : '▸ Show Code'}
                </button>
                {showBadCode && (
                  <pre className={styles.codeBlock} id={badCodeId}>
                    <code>{badCode}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Why It Matters ── */}
      {whyItMatters && (
        <section className={styles.whySection}>
          <h2 className={styles.whyTitle}>Why It Matters</h2>
          <div className={styles.whyContent}>{whyItMatters}</div>
        </section>
      )}

      {/* ── Techniques ── */}
      {techniques && techniques.length > 0 && (
        <section className={styles.techniquesSection}>
          <h2 className={styles.techniquesTitle}>WCAG Techniques</h2>
          <ul className={styles.techniquesList}>
            {techniques.map((t) => (
              <li key={t.id} className={styles.technique}>
                <code className={styles.techniqueId}>{t.id}</code>
                <span>{t.description}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Related Criteria ── */}
      {relatedCriteria && relatedCriteria.length > 0 && (
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>Related Criteria</h2>
          <ul className={styles.relatedList}>
            {relatedCriteria.map((r) => (
              <li key={r.criterion}>
                <Link to={r.path} className={styles.relatedLink}>
                  <code className={styles.relatedId}>{r.criterion}</code>
                  <span className={styles.relatedName}>{r.label}</span>
                  <span className={styles.relatedReason}>{r.reason}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
