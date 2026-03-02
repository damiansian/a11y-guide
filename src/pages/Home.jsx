import { Link } from 'react-router-dom'
import { topicGroups, principleColors } from '../data/topics'
import styles from './Home.module.css'

const principleDescriptions = {
  Perceivable:
    'Information and UI components must be presentable to users in ways they can perceive.',
  Operable:
    'UI components and navigation must be operable by all users.',
  Understandable:
    'Information and the operation of the UI must be understandable.',
  Robust:
    'Content must be robust enough to be interpreted by assistive technologies.',
}

const principles = ['Perceivable', 'Operable', 'Understandable', 'Robust']

export default function Home() {
  // Group all items by principle
  const byPrinciple = {}
  topicGroups.forEach((g) => {
    if (!byPrinciple[g.principle]) byPrinciple[g.principle] = []
    byPrinciple[g.principle].push(g)
  })

  const totalCriteria = topicGroups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <article className={styles.page}>
      {/* ── Hero ── */}
      <header className={styles.hero}>
        <h1 className={styles.heroTitle}>
          The <span className={styles.gradient}>A11y</span> Guide
        </h1>
        <p className={styles.heroSub}>
          Interactive examples for every WCAG 2.2 Level AA success criterion.
          Learn web accessibility by experiencing the difference between
          good and bad implementations.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{totalCriteria}</span>
            <span className={styles.statLabel}>Success Criteria</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>4</span>
            <span className={styles.statLabel}>Principles</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>A & AA</span>
            <span className={styles.statLabel}>Conformance Levels</span>
          </div>
        </div>
      </header>

      {/* ── Principles ── */}
      {principles.map((principle) => (
        <section key={principle} className={styles.principleSection}>
          <div className={styles.principleHeader}>
            <h2
              className={styles.principleTitle}
              style={{ color: principleColors[principle] }}
            >
              {principle}
            </h2>
            <p className={styles.principleDesc}>
              {principleDescriptions[principle]}
            </p>
          </div>

          {byPrinciple[principle]?.map((group) => (
            <div key={group.guideline} className={styles.guidelineGroup}>
              <h3 className={styles.guidelineTitle}>
                <span className={styles.guidelineNumber}>{group.guideline}</span>
                {group.title}
              </h3>
              <ul className={styles.criteriaList}>
                {group.items.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={styles.criterionCard}>
                      <span className={styles.criterionId}>{item.criterion}</span>
                      <span className={styles.criterionName}>{item.label}</span>
                      <span
                        className={styles.criterionLevel}
                        style={{
                          background:
                            item.level === 'A'
                              ? 'var(--color-level-a)'
                              : 'var(--color-level-aa)',
                        }}
                      >
                        {item.level}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </article>
  )
}
