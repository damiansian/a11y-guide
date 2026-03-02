import { allCriteria, principleColors } from '../data/topics'
import styles from './PlaceholderPage.module.css'

export default function PlaceholderPage({ criterion: criterionId }) {
  const criterion = allCriteria.find((c) => c.criterion === criterionId)

  if (!criterion) {
    return <div className={styles.container}>Criterion not found.</div>
  }

  const color = principleColors[criterion.principle]

  return (
    <article className={styles.container}>
      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.criterionBadge}>WCAG {criterion.criterion}</span>
          <span
            className={styles.levelBadge}
            style={{
              background:
                criterion.level === 'A'
                  ? 'var(--color-level-a)'
                  : 'var(--color-level-aa)',
            }}
          >
            Level {criterion.level}
          </span>
          <span className={styles.principleBadge} style={{ borderColor: color, color }}>
            {criterion.principle}
          </span>
        </div>
        <h1 className={styles.title}>{criterion.label}</h1>
        <p className={styles.guideline}>
          Guideline {criterion.guideline} — {criterion.guidelineTitle}
        </p>
      </header>

      <div className={styles.placeholder}>
        <div className={styles.icon} aria-hidden="true">🚧</div>
        <h2 className={styles.comingSoon}>Coming Soon</h2>
        <p className={styles.message}>
          Interactive good/bad examples for this criterion are being built.
          Check back soon for a hands-on demo.
        </p>
        <div className={styles.specs}>
          <div className={styles.spec}>
            <span className={styles.specLabel}>Good Example</span>
            <span className={styles.specStatus}>Planned</span>
          </div>
          <div className={styles.spec}>
            <span className={styles.specLabel}>Bad Example</span>
            <span className={styles.specStatus}>Planned</span>
          </div>
          <div className={styles.spec}>
            <span className={styles.specLabel}>Code Snippets</span>
            <span className={styles.specStatus}>Planned</span>
          </div>
          <div className={styles.spec}>
            <span className={styles.specLabel}>Why It Matters</span>
            <span className={styles.specStatus}>Planned</span>
          </div>
        </div>
      </div>
    </article>
  )
}
