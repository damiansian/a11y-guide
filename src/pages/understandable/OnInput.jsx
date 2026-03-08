import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Dropdown with explicit submit button
function GoodExample() {
  const [country, setCountry] = useState('')
  const [submitted, setSubmitted] = useState(false)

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
    select: {
      width: '100%',
      padding: '10px',
      background: 'var(--color-surface)',
      border: '2px solid var(--color-input-border)',
      borderRadius: '6px',
      color: 'var(--color-text)',
      fontSize: '14px',
      fontFamily: 'var(--font-sans)',
      cursor: 'pointer',
      marginBottom: '12px',
    },
    buttonGroup: {
      display: 'flex',
      gap: '10px',
    },
    submitButton: {
      padding: '10px 20px',
      background: 'var(--color-primary)',
      color: '#0c1929',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'background 150ms ease',
    },
    resetButton: {
      padding: '10px 20px',
      background: 'var(--color-border)',
      color: 'var(--color-text)',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'background 150ms ease',
    },
    successMessage: {
      marginTop: '16px',
      padding: '12px',
      background: 'rgba(74, 222, 128, 0.1)',
      border: '1px solid rgba(74, 222, 128, 0.3)',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#4ade80',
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

  const handleSubmit = (e) => {
    e.preventDefault()
    if (country) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label htmlFor="good-country" style={styles.label}>
            Select Your Country
          </label>
          <select
            id="good-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="oninput-select"
            style={styles.select}
          >
            <option value="">-- Choose a country --</option>
            <option value="usa">United States</option>
            <option value="canada">Canada</option>
            <option value="uk">United Kingdom</option>
            <option value="australia">Australia</option>
            <option value="india">India</option>
          </select>
          <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            The form only submits when you click the Submit button.
          </p>

          <div style={styles.buttonGroup}>
            <button
              type="submit"
              className="oninput-btn"
              style={styles.submitButton}
              onMouseEnter={(e) => (e.target.style.background = 'var(--color-primary-hover)')}
              onMouseLeave={(e) => (e.target.style.background = 'var(--color-primary)')}
            >
              Submit
            </button>
            <button
              type="reset"
              className="oninput-btn"
              style={styles.resetButton}
              onMouseEnter={(e) => (e.target.style.background = '#3a4451')}
              onMouseLeave={(e) => (e.target.style.background = 'var(--color-border)')}
            >
              Clear
            </button>
          </div>
        </div>
      </form>

      {submitted && (
        <div style={styles.successMessage}>
          ✓ <strong>Form submitted successfully!</strong> Your country was: {country}. You
          had full control over when the submission happened.
        </div>
      )}

      <div style={styles.status}>
        ✓ <strong>Predictable behavior:</strong> Changing the dropdown selection does not
        submit the form. Users must click Submit to trigger any action. This is expected
        and predictable.
      </div>
    </div>
  )
}

// Bad example: Auto-submitting dropdown
function BadExample() {
  const [country, setCountry] = useState('')
  const [flashMessage, setFlashMessage] = useState('')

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
      border: '2px solid var(--color-input-border)',
      borderRadius: '6px',
      color: 'var(--color-text)',
      fontSize: '14px',
      fontFamily: 'var(--font-sans)',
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
    flashMessage: {
      marginTop: '16px',
      padding: '12px',
      background: 'rgba(239, 68, 68, 0.1)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      borderRadius: '6px',
      fontSize: '13px',
      color: '#f87171',
      animation: 'pulse 0.5s ease-out',
    },
  }

  const handleChange = (e) => {
    const value = e.target.value
    setCountry(value)
    if (value) {
      setFlashMessage(`Form auto-submitted with: ${value}`)
      setTimeout(() => setFlashMessage(''), 2000)
    }
  }

  return (
    <div style={styles.container} role="presentation">
      <form>
        <div style={styles.formGroup}>
          <label htmlFor="bad-country" style={styles.label}>
            Select Your Country
          </label>
          <select
            id="bad-country"
            value={country}
            onChange={handleChange}
            className="oninput-select"
            style={styles.select}
          >
            <option value="">-- Choose a country --</option>
            <option value="usa">United States</option>
            <option value="canada">Canada</option>
            <option value="uk">United Kingdom</option>
            <option value="australia">Australia</option>
            <option value="india">India</option>
          </select>
          <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            Try selecting a country. Watch what happens.
          </p>
        </div>
      </form>

      {flashMessage && (
        <div style={styles.flashMessage}>
          × <strong>Unexpected submission!</strong> {flashMessage}
        </div>
      )}

      <div style={styles.warning}>
        × <strong>Unpredictable behavior:</strong> The form auto-submits the moment you
        change the dropdown. Users didn't click anything—just selecting a value triggered
        submission. Screen reader users may not realize the form submitted until they
        navigate to a new page.
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          100% { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}

export default function OnInput() {
  const description =
    'Changing the setting of any form component must not automatically cause a change of context, such as form submission, page navigation, or significant content changes. Users must be able to change input values without triggering unexpected actions. Forms should require explicit submission.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Form inputs should feel responsive and stable. When a user selects a value from a
        dropdown, they expect to see the selection change—they do not expect the form to
        submit instantly or the page to navigate away. This predictability is especially
        critical for users with cognitive disabilities, motor impairments, or screen
        reader users.
      </p>

      <p style={{ marginBottom: '16px' }}>
        Auto-submitting forms violate WCAG 3.2.2 and create serious usability problems.
        Keyboard users cannot easily undo or review their choice. Screen reader users may
        not even realize the form submitted until they've navigated to a completely
        different page. Mobile users might accidentally trigger submission while trying to
        interact with the control.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        A person with a motor disability using speech-to-text software might say "select
        Canada" to choose from a dropdown. If the form auto-submits, they've accidentally
        submitted a form without intending to. They then need to navigate back, find the
        form again, and try once more—a frustrating experience repeated every time they
        interact.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A blind screen reader user navigates a dropdown. They think they're just exploring
        options. When they stop on Canada, the form auto-submits and the page refreshes or
        navigates to a confirmation page. They have no warning and now must use their
        browser history to go back.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Right Pattern
      </h3>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Let users change any form input without triggering submission</li>
        <li>Always include an explicit Submit button</li>
        <li>Allow users to review their selections before submitting</li>
        <li>
          If you need live updates (like filtering results), announce changes to screen
          readers using ARIA live regions
        </li>
      </ul>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Exception: Filter Controls
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Some applications use dropdowns to filter content (like product listings). If
        you must use auto-submission for filtering:
      </p>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li>Use ARIA live regions to announce results updates</li>
        <li>
          Provide a way to disable auto-submission in preferences (for users with motor
          disabilities)
        </li>
        <li>Never navigate away—only update content on the same page</li>
        <li>Clearly label that selection triggers filtering</li>
      </ul>

      <p>
        The core principle: <strong>users must maintain control over when actions occur</strong>. Input
        alone should never cause context changes. Explicit, user-initiated actions (button
        clicks) should trigger form submissions.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G80',
      description:
        'Providing a submit button to initiate a change of context — always use explicit form submission.',
    },
    {
      id: 'H32',
      description:
        'Providing submit buttons — clearly labeled buttons for user-triggered actions.',
    },
    {
      id: 'F36',
      description:
        'Failure by automatically submitting a form and given a change of context without warning — the failure example.',
    },
    {
      id: 'G13',
      description:
        'Describing what will happen before a change of context is initiated — inform users of consequences before submission.',
    },
  ]

  const goodCode = `<form onSubmit={handleSubmit}>
  <label htmlFor="country">Select Country</label>
  <select id="country" onChange={(e) => setCountry(e.target.value)}>
    <option>-- Choose --</option>
    <option>USA</option>
    <option>Canada</option>
  </select>
  
  <button type="submit">Submit</button>
</form>

// Form only submits when user clicks button
const handleSubmit = (e) => {
  e.preventDefault()
  // Process form
}`

  const badCode = `<form>
  <label htmlFor="country">Select Country</label>
  <select id="country" onChange={(e) => {
    // WRONG: Form submits on change
    submitForm(e.target.value)
  }}>
    <option>-- Choose --</option>
    <option>USA</option>
    <option>Canada</option>
  </select>
</form>

const submitForm = (country) => {
  // Auto-submit without user clicking button
  document.form.submit()
}`

  return (
    <>
      <style>{`
        .oninput-select:focus-visible,
        .oninput-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <ExamplePair
        criterion="3.2.2"
        testing="manual"
        level="A"
        title="On Input"
        principle="Understandable"
        description={description}
        goodExample={<GoodExample />}
        badExample={<BadExample />}
        goodCode={goodCode}
        badCode={badCode}
        whyItMatters={whyItMatters}
        techniques={techniques}
        relatedCriteria={[
          {
            criterion: '3.2.1',
            path: '/understandable/on-focus',
            label: 'On Focus',
            reason: 'Both address context changes',
          },
        ]}
      />
    </>
  )
}
