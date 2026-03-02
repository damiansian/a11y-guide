import { useState, useId } from 'react'
import styles from './ExamplePair.module.css'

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
          <span className={styles.criterionBadge}>WCAG {criterion}</span>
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
    </article>
  )
}
