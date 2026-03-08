import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Clear labels with helper text via aria-describedby
function GoodExample() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (
      password.length >= 8 &&
      /\d/.test(password) &&
      /[A-Z]/.test(password) &&
      password === confirmPassword
    ) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-good-border)',
          borderRadius: '8px',
          padding: '20px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '24px', marginBottom: '12px' }}>✓</div>
        <p style={{ color: 'var(--color-good)', fontWeight: '600' }}>
          Password set successfully!
        </p>
        <button
          className="labels-btn"
          onClick={() => {
            setPassword('')
            setConfirmPassword('')
            setSubmitted(false)
          }}
          style={{
            marginTop: '16px',
            padding: '8px 16px',
            background: 'var(--color-primary)',
            color: '#0a0e1a',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          Reset
        </button>
      </div>
    )
  }

  const passwordStrengthId = 'password-instructions'
  const confirmPasswordId = 'confirm-password-instructions'

  return (
    <>
      <style>{`
        .labels-input:focus-visible,
        .labels-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-good-border)',
          borderRadius: '8px',
          padding: '20px',
        }}
      >
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="good-password"
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Create Password
            </label>
            <p
              id={passwordStrengthId}
              style={{
                fontSize: '12px',
                color: '#94a3b8',
                marginBottom: '8px',
                lineHeight: '1.6',
              }}
            >
              Must be at least 8 characters long, include at least one number (0-9)
              and one uppercase letter (A-Z).
            </p>
            <input
              className="labels-input"
              id="good-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-describedby={passwordStrengthId}
              placeholder="Enter password"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: '2px solid var(--color-input-border)',
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />

            {/* Password strength indicators */}
            {password && (
              <div
                style={{
                  marginTop: '12px',
                  fontSize: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ color: password.length >= 8 ? '#4ade80' : '#94a3b8' }}>
                  {password.length >= 8 ? '✓' : '○'} At least 8 characters
                </div>
                <div
                  style={{
                    color: /\d/.test(password) ? '#4ade80' : '#94a3b8',
                  }}
                >
                  {/\d/.test(password) ? '✓' : '○'} Contains a number
                </div>
                <div
                  style={{
                    color: /[A-Z]/.test(password) ? '#4ade80' : '#94a3b8',
                  }}
                >
                  {/[A-Z]/.test(password) ? '✓' : '○'} Contains uppercase letter
                </div>
              </div>
            )}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="good-confirm"
              style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Confirm Password
            </label>
            <p
              id={confirmPasswordId}
              style={{
                fontSize: '12px',
                color: '#94a3b8',
                marginBottom: '8px',
              }}
            >
              Passwords must match exactly.
            </p>
            <input
              className="labels-input"
              id="good-confirm"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-describedby={confirmPasswordId}
              placeholder="Re-enter password"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: '2px solid var(--color-input-border)',
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
            {confirmPassword && password !== confirmPassword && (
              <div style={{ color: '#f87171', fontSize: '12px', marginTop: '6px' }}>
                Passwords do not match
              </div>
            )}
          </div>

          <button
            className="labels-btn"
            type="submit"
            disabled={
              password.length < 8 ||
              !/\d/.test(password) ||
              !/[A-Z]/.test(password) ||
              password !== confirmPassword
            }
            style={{
              padding: '10px 20px',
              background:
                password.length >= 8 &&
                /\d/.test(password) &&
                /[A-Z]/.test(password) &&
                password === confirmPassword
                  ? 'var(--color-good)'
                  : '#4a5568',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
            }}
          >
            Create Password
          </button>
        </form>

        <p
          style={{
            fontSize: '12px',
            color: '#4ade80',
            marginTop: '16px',
            lineHeight: '1.6',
          }}
        >
          ✓ Clear visible labels + helper text connected via aria-describedby.
          Instructions tell users exactly what's required. Real-time feedback shows
          progress.
        </p>
      </div>
    </>
  )
}

// Bad example: Placeholder-only, no visible labels
function BadExample() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password && confirmPassword && password === confirmPassword) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-bad-border)',
          borderRadius: '8px',
          padding: '20px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '24px', marginBottom: '12px' }}>✓</div>
        <p style={{ color: 'var(--color-text-muted)' }}>Password set!</p>
        <button
          className="labels-btn"
          onClick={() => {
            setPassword('')
            setConfirmPassword('')
            setSubmitted(false)
          }}
          style={{
            marginTop: '16px',
            padding: '8px 16px',
            background: 'var(--color-primary)',
            color: '#0a0e1a',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          Reset
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .labels-input:focus-visible,
        .labels-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <div
        role="presentation"
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-bad-border)',
          borderRadius: '8px',
          padding: '20px',
        }}
      >
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <input
              className="labels-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: '2px solid var(--color-input-border)',
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <input
              className="labels-input"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: '2px solid var(--color-input-border)',
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <button
            className="labels-btn"
            type="submit"
            style={{
              padding: '10px 20px',
              background: 'var(--color-primary)',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
            }}
          >
            Create Password
          </button>
        </form>

        <p
          style={{
            fontSize: '12px',
            color: '#f87171',
            marginTop: '16px',
            lineHeight: '1.6',
          }}
        >
          × Only placeholders—no visible labels or helper text. When you start typing,
          the placeholder disappears and you lose context. No instructions on password
          requirements. Screen readers can't announce the purpose of the fields.
        </p>
      </div>
    </>
  )
}

export default function LabelsOrInstructions() {
  const description =
    'Form controls must have clear, visible labels and helper text explaining what input is required. Labels should be connected to inputs using the label element or aria-labelledby, and helper text should be connected via aria-describedby. Placeholder text alone is never sufficient—it disappears when focus is placed on the field.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Placeholders are not labels. When a user clicks an input field, the placeholder
        text disappears, leaving them wondering what they're supposed to enter. This is
        a significant accessibility problem, especially for users with memory
        impairments, ADHD, or dyslexia who may lose track of what the field requires
        once the placeholder is gone.
      </p>

      <p style={{ marginBottom: '16px' }}>
        Screen reader users are doubly affected: many screen readers don't even announce
        placeholder text, so these users have no idea what the field is for. Even if the
        screen reader announces the placeholder, it's lost once focus leaves the field.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Placeholder Problem
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Consider someone with working memory challenges trying to fill out a password
        form. They see "Password: _______" with placeholder text "Enter 8+ characters."
        They click the field. The placeholder disappears. Now they've forgotten the
        requirement and have to click away to see the placeholder again. This creates
        unnecessary friction.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A sighted user can at least refer back to the form structure or nearby text. A
        screen reader user using Tab navigation might not even hear the placeholder
        announced, leaving them completely in the dark about requirements.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Best Practice: Visible Labels + Helper Text
      </h3>
      <p style={{ marginBottom: '16px' }}>
        The accessible pattern is: (1) a visible <code>&lt;label&gt;</code> element
        connected via <code>for/id</code>, and (2) helper text connected via{' '}
        <code>aria-describedby</code>. This ensures the purpose of the field is always
        visible and always announced by screen readers.
      </p>

      <p style={{ marginBottom: '16px' }}>
        If you use placeholder text in addition to a label, that's fine—placeholders can
        be useful for providing format hints (like "MM/DD/YYYY" for a date field). But
        they should never be the only way to convey the field's purpose.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        A user with dyslexia might need to read the label multiple times to understand
        the requirement. With a visible label always present, they can easily reference
        it. A user with ADHD benefits from clear instructions—helper text telling them
        exactly what's needed reduces cognitive load.
      </p>

      <p>
        This criterion is Level A because labels and instructions are fundamental to
        making forms usable for everyone. Without them, users can't understand what
        input is required, period.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G131',
      description:
        'Providing descriptive labels — tell users what each form field is for.',
    },
    {
      id: 'H44',
      description:
        'Using label elements to associate text labels with form controls — the standard HTML way.',
    },
    {
      id: 'ARIA1',
      description:
        'Using aria-describedby for descriptive text — connect helper text to the input.',
    },
  ]

  const goodCode = `<label htmlFor="password">Create Password</label>
<p id="password-help">
  Must be at least 8 characters, include a number and 
  uppercase letter.
</p>
<input
  id="password"
  type="password"
  aria-describedby="password-help"
/>

<label htmlFor="confirm">Confirm Password</label>
<p id="confirm-help">Passwords must match exactly.</p>
<input
  id="confirm"
  type="password"
  aria-describedby="confirm-help"
/>`

  const badCode = `<!-- No label element -->
<input
  type="password"
  placeholder="Password"
/>

<input
  type="password"
  placeholder="Confirm password"
/>

<!-- Placeholder disappears when focused, leaving no label.
     Screen readers may not announce placeholder text. -->
`

  return (
    <ExamplePair
      criterion="3.3.2"
        testing="partial"
      level="A"
      title="Labels or Instructions"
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
          criterion: '3.3.1',
          path: '/understandable/error-identification',
          label: 'Error Identification',
          reason: 'Clear labels prevent errors',
        },
        {
          criterion: '3.3.7',
          path: '/understandable/redundant-entry',
          label: 'Redundant Entry',
          reason: 'Labels support data management',
        },
      ]}
    />
  )
}
