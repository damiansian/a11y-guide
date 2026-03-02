import { useEffect, useRef, useCallback } from 'react'
import styles from './Modal.module.css'

export default function Modal({
  isOpen,
  onClose,
  title,
  triggerRef,
  children,
}) {
  const dialogRef = useRef(null)
  const titleId = useRef(`modal-title-${Math.random().toString(36).substr(2, 9)}`)

  // Get all focusable elements inside the dialog
  const getFocusableElements = useCallback(() => {
    if (!dialogRef.current) return []

    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ]

    const focusableElements = dialogRef.current.querySelectorAll(
      focusableSelectors.join(',')
    )

    return Array.from(focusableElements)
  }, [])

  // Handle Tab key (focus trap)
  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements()
      if (focusableElements.length === 0) return

      const currentFocus = document.activeElement
      const currentIndex = focusableElements.indexOf(currentFocus)

      if (event.shiftKey) {
        // Shift+Tab: move to previous element
        event.preventDefault()
        const previousIndex = currentIndex <= 0 ? focusableElements.length - 1 : currentIndex - 1
        focusableElements[previousIndex].focus()
      } else {
        // Tab: move to next element
        event.preventDefault()
        const nextIndex = currentIndex === -1 || currentIndex >= focusableElements.length - 1 ? 0 : currentIndex + 1
        focusableElements[nextIndex].focus()
      }
    },
    [getFocusableElements, onClose]
  )

  // Handle modal opening/closing
  useEffect(() => {
    if (!isOpen) return

    // Focus management when opening
    const focusableElements = getFocusableElements()
    if (focusableElements.length > 0) {
      // Focus the first focusable element
      focusableElements[0].focus()
    } else if (dialogRef.current) {
      // If no focusable elements, focus the dialog itself
      dialogRef.current.focus()
    }

    // Prevent body scroll
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Add event listener
    document.addEventListener('keydown', handleKeyDown)

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, handleKeyDown, getFocusableElements])

  // Return focus to trigger element when closing
  useEffect(() => {
    if (isOpen) return

    if (triggerRef?.current) {
      triggerRef.current.focus()
    }
  }, [isOpen, triggerRef])

  // Handle backdrop click
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId.current}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <h2 id={titleId.current} className={styles.title}>
            {title}
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}
