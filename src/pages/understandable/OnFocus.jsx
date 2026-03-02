import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Form inputs with normal focus behavior
function GoodExample() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [country, setCountry] = useState('')

  const styles = {
    container: {
      background: 'var(--color-surface-raised)',
      border: '2px solid var(--color-good-border)',
      borderRadius: '8px',
      padding: '20px',
    },
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      marginBottom: '6px',
      fontSize: '14px',
      fontWeight: '600',
      color: 'var(--color-text)',
    },
    input: {
      width: '100%',
      padding: '10px',
      background: 'var(--color-surface)',
      border: '2px solid var(--color-border)',
      borderRadius: '6px',
      color: 'var(--color-text)',
      fontSize: '14px',
      fontFamily: 'var(--font-sans)',
      transition: 'border-color 150ms ease',
    },
    select: {
      width: '100%',
      padding: '10px',
      background: 'var(--color-surface)',
      border: '2px solid var(--color-border)',
      borderRadius: '6px',
      color: 'var(--color-text)',
      fontSize: '14px',
      fontFamily: 'var(--font-sans)',
      cursor: 'pointer',
      transition: 'border-color 150ms ease',
    },
    status: {
      marginTop: '16px',
      padding: '12px',
      background: 'rgba(74, 222, 128, 0.1)',
      border: '1px solid rgba(74, 222, 128, 0.3)',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#4ade80',
    },
  }

  return (
    <div style={styles.container}>
      <form style={{ pointerEvents: 'auto' }}>
        <div style={styles.formGroup}>
          <label htmlFor="good-first" style={styles.label}>
            First Name
          </label>
          <input
            id="good-first"
            type="text"
            placeholder="Enter your first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            onFocus={() => {
              console.log('First name field focused')
            }}
            className="onfocus-input"
            style={styles.input}
          />
          <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            Focus this field and notice nothing unexpected happens.
          </p>
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="good-last" style={styles.label}>
            Last Name
          </label>
          <input
            id="good-last"
            type="text"
            placeholder="Enter your last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="onfocus-input"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="good-country" style={styles.label}>
            Country
          </label>
          <select
            id="good-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="onfocus-select"
            style={styles.select}
          >
            <option value="">Select a country</option>
            <option value="usa">United States</option>
            <option value="canada">Canada</option>
            <option value="uk">United Kingdom</option>
            <option value="australia">Australia</option>
            <option value="india">India</option>
          </select>
          <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            Use Tab to move through fields. Only the visual focus outline changes.
          </p>
        </div>

        <div style={styles.status}>
          ✓ <strong>Predictable behavior:</strong> Focusing fields only shows a focus
          outline. No modals, redirects, or unexpected context changes. Users can
          navigate with confidence.
        </div>
      </form>
    </div>
  )
}

// Bad example: Dropdown that triggers unexpected context change on focus
function BadExample() {
  const [triggered, setTriggered] = useState(false)
  const [triggerCount, setTriggerCount] = useState(0)

  const handleFocus = () => {
    setTriggered(true)
    setTriggerCount((c) => c + 1)
  }

  const handleReset = () => {
    setTriggered(false)
    setTriggerCount(0)
  }

  const styles = {
    container: {
      background: 'var(--color-surface-raised)',
      border: '2px solid var(--color-bad-border)',
      borderRadius: '8px',
      padding: '20px',
      position: 'relative',
    },
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      marginBottom: '6px',
      fontSize: '14px',
      fontWeight: '600',
      color: 'var(--color-text)',
    },
    select: {
      width: '100%',
      padding: '10px',
      background: 'var(--color-surface)',
      border: triggered ? '2px solid #ef4444' : '2px solid var(--color-border)',
      borderRadius: '6px',
      color: 'var(--color-text)',
      fontSize: '14px',
      fontFamily: 'var(--font-sans)',
      cursor: 'pointer',
    },
    alert: {
      marginTop: '12px',
      padding: '16px',
      background: 'rgba(239, 68, 68, 0.15)',
      border: '2px solid #ef4444',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#fca5a5',
      animation: 'onfocus-shake 0.3s ease',
    },
    alertTitle: {
      fontWeight: '700',
      fontSize: '15px',
      color: '#f87171',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    counter: {
      display: 'inline-block',
      background: '#ef4444',
      color: '#fff',
      fontSize: '12px',
      fontWeight: '700',
      padding: '2px 8px',
      borderRadius: '10px',
    },
    resetBtn: {
      marginTop: '12px',
      padding: '8px 16px',
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: '6px',
      color: 'var(--color-text-muted)',
      fontSize: '13px',
      cursor: 'pointer',
    },
    warning: {
      marginTop: '16px',
      padding: '12px',
      background: 'rgba(239, 68, 68, 0.1)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#f87171',
    },
  }

  return (
    <div style={styles.container} role="presentation">
      <style>{`
        @keyframes onfocus-shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
      `}</style>
      <form>
        <div style={styles.formGroup}>
          <label htmlFor="bad-country" style={styles.label}>
            Country
          </label>
          <select
            id="bad-country"
            onFocus={handleFocus}
            className="onfocus-select"
            style={styles.select}
          >
            <option value="">Select a country</option>
            <option value="usa">United States</option>
            <option value="canada">Canada</option>
            <option value="uk">United Kingdom</option>
          </select>
          <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            Tab to the dropdown and see what happens.
          </p>
        </div>

        {triggered && (
          <div style={styles.alert} role="status" aria-live="polite" key={triggerCount}>
            <div style={styles.alertTitle}>
              <span aria-hidden="true">⚠</span>
              Context change triggered on focus!
              <span style={styles.counter}>{triggerCount}×</span>
            </div>
            <p style={{ marginBottom: '8px', lineHeight: '1.5' }}>
              A real implementation might open a modal, redirect to another page, or
              auto-submit a form here — all triggered just by the field receiving focus.
              The user didn't select anything or press Enter. Just tabbing into the field
              caused this disruption.
            </p>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
              Try tabbing away and back — notice it fires every time the field gets focus,
              making the form unpredictable for keyboard users.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="onfocus-btn"
              style={styles.resetBtn}
            >
              Reset demo
            </button>
          </div>
        )}

        <div style={styles.warning}>
          ✕ <strong>Unpredictable behavior:</strong> This dropdown fires an action on
          focus. In a real app this could open a modal, navigate away, or submit data —
          all without the user doing anything except tabbing through the form.
        </div>
      </form>
    </div>
  )
}

export default function OnFocus() {
  const description =
    'Changing focus (by tabbing through a page or using other focus management) must not cause an unexpected change of context. Users must be able to navigate with the keyboard without being surprised by automatic modal dialogs, page navigations, or other disruptive actions triggered solely by receiving focus.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Many keyboard and screen reader users navigate web pages using Tab and Shift+Tab
        to move between form fields, links, and buttons. This is their primary
        interaction method. They expect that simply moving focus will not trigger
        unexpected changes to the page layout, open dialogs, or navigate away.
      </p>

      <p style={{ marginBottom: '16px' }}>
        When developers attach <code>onFocus</code> event handlers that open modals,
        redirect users, or otherwise change context, they violate this principle. A user
        with a screen reader cannot easily explore a page because each Tab keystroke
        might trigger a surprise action. This creates a confusing, unusable experience.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Consider a person with motor disabilities using eye-tracking software to control
        a computer. They use Tab to navigate forms. If focusing a field opens a modal,
        their carefully controlled eye movements are disrupted—they may lose their place
        in the form or need to close the modal just to continue.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A blind screen reader user with tremors who accidentally triggers focus might
        unexpectedly navigate away from the page entirely. They would need to use back
        button navigation to return, breaking their workflow and creating frustration.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        What's Allowed
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Visual changes that are purely visual (focus outline, background color change,
        expanding a submenu) are fine. The key word is "context"—focus must not cause:
      </p>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Opening dialogs or modals</li>
        <li>Navigating to a different page</li>
        <li>Submitting forms</li>
        <li>Launching video/audio</li>
        <li>Triggering validation errors suddenly</li>
        <li>Dynamically rearranging content</li>
      </ul>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Right Way
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Use <code>onChange</code> events instead of <code>onFocus</code> for form
        interactions. Save changes when the user explicitly interacts with controls. Use
        <code>onClick</code> for button-triggered actions. This respects the user's
        agency and allows them to navigate without surprises.
      </p>

      <p>
        When you need to provide additional information about a focused field, use
        techniques like <code>aria-describedby</code> to link descriptive text that
        screen readers announce. This provides help without causing a context change.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G107',
      description:
        'Using "activate" rather than "focus" as a trigger for changes of context — prefer onChange/onClick over onFocus.',
    },
    {
      id: 'F55',
      description:
        'Failure by using script to remove focus when focus is received — do not use onFocus to hide or redirect.',
    },
    {
      id: 'H85',
      description:
        'Using OPTGROUP to group OPTION elements inside a SELECT — accessible dropdowns without focus handlers.',
    },
  ]

  const goodCode = `<form>
  <label htmlFor="country">Country</label>
  <select id="country" onChange={handleChange}>
    <option>Select a country</option>
    <option>United States</option>
    <option>Canada</option>
  </select>
</form>

// Event fires on user action (onChange), not on focus
const handleChange = (e) => {
  // Handle the selection
}`

  const badCode = `<select onFocus={() => openModal()}>
  <option>Select a country</option>
</select>

// WRONG: Opening a modal on focus is unexpected
const openModal = () => {
  setShowModal(true)
}`

  return (
    <>
      <style>{`
        .onfocus-input:focus-visible,
        .onfocus-select:focus-visible,
        .onfocus-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <ExamplePair
        criterion="3.2.1"
        testing="manual"
        level="A"
        title="On Focus"
        principle="Understandable"
        description={description}
        goodExample={<GoodExample />}
        badExample={<BadExample />}
        goodCode={goodCode}
        badCode={badCode}
        whyItMatters={whyItMatters}
        techniques={techniques}
      />
    </>
  )
}
