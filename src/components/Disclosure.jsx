import { useState, useId } from 'react';
import styles from './Disclosure.module.css';

export default function Disclosure({
  label,
  children,
  defaultOpen = false,
  isOpen: controlledIsOpen,
  onToggle,
  className,
}) {
  // Generate unique ID for the content container
  const contentId = useId();

  // Support both controlled and uncontrolled modes
  const [uncontrolledIsOpen, setUncontrolledIsOpen] = useState(defaultOpen);
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : uncontrolledIsOpen;

  const handleToggle = () => {
    if (isControlled) {
      // Controlled mode: call onToggle callback
      if (onToggle) {
        onToggle(!controlledIsOpen);
      }
    } else {
      // Uncontrolled mode: update internal state
      setUncontrolledIsOpen((prev) => !prev);
    }
  };

  return (
    <div className={`${styles.disclosure} ${className || ''}`}>
      <button
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={handleToggle}
      >
        <span className={styles.chevron} aria-hidden="true">
          {isOpen ? '▾' : '▸'}
        </span>
        {label}
      </button>
      {isOpen && (
        <div id={contentId} className={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
}
