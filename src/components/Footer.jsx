import styles from './Footer.module.css'
import ExternalLink from './ExternalLink'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copyright}>
          &copy; {currentYear} The A11y Guide. Built as a learning resource for web accessibility.
        </p>
        <p className={styles.standard}>
          Referencing{' '}
          <ExternalLink href="https://www.w3.org/TR/WCAG22/">
            WCAG 2.2
          </ExternalLink>{' '}
          &mdash; Web Content Accessibility Guidelines
        </p>
      </div>
    </footer>
  )
}
