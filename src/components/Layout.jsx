import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Footer from './Footer'
import styles from './Layout.module.css'

export default function Layout() {
  const mainRef = useRef(null)
  const { pathname } = useLocation()
  const isFirstRender = useRef(true)

  // Move focus to main content on route change (not on initial load)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (mainRef.current) {
      mainRef.current.focus()
      window.scrollTo(0, 0)
    }
  }, [pathname])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className={styles.layout}>
        <Sidebar />
        <div className={styles.content}>
          <main
            ref={mainRef}
            className={styles.main}
            id="main-content"
            tabIndex={-1}
          >
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}
