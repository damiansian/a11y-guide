import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Email validation with specific suggestion
function GoodExample() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const validateEmail = (value) => {
    if (!value.trim()) {
      return 'Email is required'
    }
    if (!value.includes('@')) {
      return 'Email must include @ symbol. For example: name@example.com'
    }
    if (!value.includes('.')) {
      return "Email must include a domain. For example: name@example.com"
    }
    const parts = value.split('@')
    if (parts[0].length === 0) {
      return "Username (before @) cannot be empty. For example: john@example.com"
    }
    if (!parts[1].includes('.')) {
      return "Domain must include a dot. For example: name@example.com"
    }
    return null
  }

  const handleChange = (value) => {
    setEmail(value)
    const validationError = validateEmail(value)
    setError(validationError)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationError = validateEmail(email)
    if (!validationError) {
      setSubmitted(true)
    } else {
      setError(validationError)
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
          Email registered successfully!
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginTop: '8px' }}>
          {email}
        </p>
        <button
          className="errorsug-btn"
          onClick={() => {
            setEmail('')
            setError(null)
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
          Register Another
        </button>
      </div>
    )
  }

  const errorId = 'email-error'

  return (
    <>
      <style>{`
        .errorsug-input:focus-visible,
        .errorsug-btn:focus-visible {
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
              htmlFor="good-email"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Email Address
            </label>
            <input
              className="errorsug-input"
              id="good-email"
              type="email"
              value={email}
              onChange={(e) => handleChange(e.target.value)}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={!!error}
              placeholder="name@example.com"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: `2px solid ${error ? '#f87171' : 'var(--color-input-border)'}`,
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
            {error && (
              <div
                id={errorId}
                role="alert"
                style={{
                  color: '#f87171',
                  fontSize: '13px',
                  marginTop: '8px',
                  lineHeight: '1.5',
                }}
              >
                {error}
              </div>
            )}
          </div>

          <button
            className="errorsug-btn"
            type="submit"
            style={{
              padding: '10px 20px',
              background: error ? '#4a5568' : 'var(--color-good)',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
            }}
            disabled={!!error}
          >
            Register Email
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
          ✓ When validation fails, the error message explains what's wrong AND provides
          a specific example or suggestion for how to fix it. This helps users understand
          and correct the problem quickly.
        </p>
      </div>
    </>
  )
}

// Bad example: Vague error with no suggestion
function BadExample() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (value) => {
    setEmail(value)
    setError(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.includes('@') || !email.includes('.')) {
      setError(true)
    } else {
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
        <p style={{ color: 'var(--color-text-muted)' }}>Email registered!</p>
        <button
          className="errorsug-btn"
          onClick={() => {
            setEmail('')
            setError(false)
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
        .errorsug-input:focus-visible,
        .errorsug-btn:focus-visible {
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
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="bad-email"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Email Address
            </label>
            <input
              className="errorsug-input"
              id="bad-email"
              type="email"
              value={email}
              onChange={(e) => handleChange(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: `2px solid ${error ? '#f87171' : 'var(--color-input-border)'}`,
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
            {error && (
              <div
                style={{
                  color: '#f87171',
                  fontSize: '13px',
                  marginTop: '8px',
                }}
              >
                Invalid input
              </div>
            )}
          </div>

          <button
            className="errorsug-btn"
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
            Register Email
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
          × Error message says only "Invalid input"—no explanation of what's wrong or
          how to fix it. Users must guess what the correct format is, leading to
          frustration and form abandonment.
        </p>
      </div>
    </>
  )
}

export default function ErrorSuggestion() {
  const description =
    'When users encounter input errors, the error message should not only explain what went wrong, but also provide a specific suggestion or example of the correct format. This helps users understand and correct the problem without guessing or trial-and-error.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Error messages that only say "Invalid input" or "Please try again" are
        infuriating. Users are left to guess what format is expected. Is it
        "user@example.com" or "user @ example.com"? Should the password be
        8-12 characters or 8+ characters? This uncertainty causes frustration and
        form abandonment.
      </p>

      <p style={{ marginBottom: '16px' }}>
        For users with cognitive disabilities, dyslexia, or ADHD, the ability to
        immediately understand the correction is critical. Without a specific
        suggestion, these users may struggle for minutes trying different format
        variations, causing unnecessary cognitive load and stress.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Examples of Helpful vs. Unhelpful Errors
      </h3>
      <p style={{ marginBottom: '16px' }}>
        <strong>Bad:</strong> "Invalid email"
        <br />
        <strong>Good:</strong> "Email must include @ symbol and a domain. For example:
        name@example.com"
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Bad:</strong> "Password requirements not met"
        <br />
        <strong>Good:</strong> "Password must be at least 8 characters and include at
        least one number and one uppercase letter."
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Bad:</strong> "Phone number invalid"
        <br />
        <strong>Good:</strong> "Phone must be 10 digits. For example: (555) 123-4567"
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Why This Reduces Abandonment
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Studies show that form abandonment increases dramatically when users encounter
        errors without helpful suggestions. A user who sees "Email is invalid" might
        give up and abandon the form entirely. But a user who sees "Email must include @
        symbol. For example: name@example.com" knows exactly what to do and continues.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This is especially important for e-commerce sites, registration forms, and any
        critical user task. Helpful error messages are a business metric, not just an
        accessibility feature.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Best Practice: Describe + Suggest + Example
      </h3>
      <p>
        The ideal error message has three parts: (1) what went wrong, (2) why it's
        wrong, and (3) an example of the correct format. This approach works for
        everyone—sighted users, screen reader users, users with cognitive disabilities,
        and users in high-stress situations.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G83',
      description:
        'Providing text descriptions to identify required fields and what input is expected.',
    },
    {
      id: 'G85',
      description:
        'Providing a text description when user input fails validation.',
    },
    {
      id: 'G177',
      description:
        'Providing suggested correction text — tell users how to fix the problem.',
    },
  ]

  const goodCode = `const validateEmail = (value) => {
  if (!value.includes('@')) {
    return 'Email must include @ symbol. For example: name@example.com'
  }
  if (!value.includes('.')) {
    return 'Domain must include a dot. For example: name@example.com'
  }
  return null
}

{error && (
  <div role="alert" style={{ color: '#f87171' }}>
    {error}
  </div>
)}`

  const badCode = `const validateEmail = (value) => {
  if (!value.includes('@') || !value.includes('.')) {
    return 'Invalid input'
  }
  return null
}

{error && (
  <div style={{ color: '#f87171' }}>
    Invalid input
  </div>
)}`

  return (
    <ExamplePair
      criterion="3.3.3"
        testing="manual"
      level="AA"
      title="Error Suggestion"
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
          reason: 'Identify then suggest correction',
        },
        {
          criterion: '3.3.4',
          path: '/understandable/error-prevention',
          label: 'Error Prevention',
          reason: 'Prevent errors in sensitive forms',
        },
      ]}
    />
  )
}
