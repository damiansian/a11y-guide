import { useState, useId } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Form with comprehensive error identification
function GoodExample() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!formState.name.trim()) newErrors.name = 'Name is required'
    if (!formState.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!formState.email.includes('@')) {
      newErrors.email = 'Email must be valid'
    }
    if (!formState.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(formState.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const handleChange = (field, value) => {
    setFormState({ ...formState, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: null })
    }
  }

  const focusField = (field) => {
    document.getElementById(`field-${field}`)?.focus()
  }

  const nameErrorId = `error-name`
  const emailErrorId = `error-email`
  const phoneErrorId = `error-phone`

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
        <div
          style={{
            fontSize: '24px',
            marginBottom: '12px',
          }}
        >
          ✓
        </div>
        <p style={{ color: 'var(--color-good)', fontWeight: '600' }}>
          Form submitted successfully!
        </p>
        <p
          style={{
            color: 'var(--color-text-muted)',
            fontSize: '14px',
            marginTop: '8px',
          }}
        >
          All fields were validated correctly.
        </p>
        <button
          className="errorid-btn"
          onClick={() => {
            setSubmitted(false)
            setFormState({ name: '', email: '', phone: '' })
            setErrors({})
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
          Reset Form
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .errorid-input:focus-visible,
        .errorid-btn:focus-visible {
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
        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            aria-live="polite"
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '2px solid #f87171',
              borderRadius: '6px',
              padding: '16px',
              marginBottom: '20px',
            }}
          >
            <p
              style={{
                color: '#f87171',
                fontWeight: '600',
                marginBottom: '12px',
              }}
            >
              Please correct the following errors:
            </p>
            <ul
              style={{
                listStyle: 'none',
                paddingLeft: 0,
                color: 'var(--color-text)',
              }}
            >
              {Object.entries(errors).map(
                ([field, error]) =>
                  error && (
                    <li key={field} style={{ marginBottom: '8px' }}>
                      <button
                        className="errorid-btn"
                        onClick={() => focusField(field)}
                        style={{
                          color: '#38bdf8',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          textDecoration: 'underline',
                          padding: 0,
                          fontSize: '14px',
                        }}
                        aria-label={`Error in ${field}: ${error}. Click to go to field.`}
                      >
                        {field.charAt(0).toUpperCase() + field.slice(1)}: {error}
                      </button>
                    </li>
                  )
              )}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="field-name"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Full Name {errors.name && <span style={{ color: '#f87171' }}>*</span>}
            </label>
            <input
              className="errorid-input"
              id="field-name"
              type="text"
              value={formState.name}
              onChange={(e) => handleChange('name', e.target.value)}
              aria-describedby={errors.name ? nameErrorId : undefined}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: `2px solid ${errors.name ? '#f87171' : 'var(--color-input-border)'}`,
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
            {errors.name && (
              <div
                id={nameErrorId}
                style={{
                  color: '#f87171',
                  fontSize: '12px',
                  marginTop: '6px',
                }}
              >
                {errors.name}
              </div>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="field-email"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Email {errors.email && <span style={{ color: '#f87171' }}>*</span>}
            </label>
            <input
              className="errorid-input"
              id="field-email"
              type="email"
              value={formState.email}
              onChange={(e) => handleChange('email', e.target.value)}
              aria-describedby={errors.email ? emailErrorId : undefined}
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: `2px solid ${errors.email ? '#f87171' : 'var(--color-input-border)'}`,
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
            {errors.email && (
              <div
                id={emailErrorId}
                style={{
                  color: '#f87171',
                  fontSize: '12px',
                  marginTop: '6px',
                }}
              >
                {errors.email}
              </div>
            )}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="field-phone"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Phone {errors.phone && <span style={{ color: '#f87171' }}>*</span>}
            </label>
            <input
              className="errorid-input"
              id="field-phone"
              type="tel"
              value={formState.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              aria-describedby={errors.phone ? phoneErrorId : undefined}
              placeholder="1234567890"
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'var(--color-surface)',
                border: `2px solid ${errors.phone ? '#f87171' : 'var(--color-input-border)'}`,
                borderRadius: '4px',
                color: 'var(--color-text)',
                fontSize: '14px',
                fontFamily: 'inherit',
              }}
            />
            {errors.phone && (
              <div
                id={phoneErrorId}
                style={{
                  color: '#f87171',
                  fontSize: '12px',
                  marginTop: '6px',
                }}
              >
                {errors.phone}
              </div>
            )}
          </div>

          <button
            className="errorid-btn"
            type="submit"
            style={{
              padding: '10px 20px',
              background: 'var(--color-good)',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
            }}
          >
            Submit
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
          ✓ Errors are identified in a list at the top, with keyboard-navigable links
          that focus the errored field. Each field has a red border and inline error text
          connected via aria-describedby.
        </p>
      </div>
    </>
  )
}

// Bad example: Vague error banner with no navigation
function BadExample() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [hasError, setHasError] = useState(false)

  const validate = () => {
    const hasErrors =
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.phone.trim()
    return hasErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setHasError(true)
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
        <p style={{ color: 'var(--color-text-muted)' }}>Form submitted!</p>
        <button
          className="errorid-btn"
          onClick={() => {
            setSubmitted(false)
            setFormState({ name: '', email: '', phone: '' })
            setHasError(false)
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
          Reset Form
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .errorid-input:focus-visible,
        .errorid-btn:focus-visible {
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
        {hasError && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '2px solid #f87171',
              borderRadius: '6px',
              padding: '16px',
              marginBottom: '20px',
              color: '#f87171',
              fontWeight: '600',
            }}
          >
            There are errors in the form. Please try again.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="bad-name"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Full Name
            </label>
            <input
              className="errorid-input"
              id="bad-name"
              type="text"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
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

          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="bad-email"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Email
            </label>
            <input
              className="errorid-input"
              id="bad-email"
              type="email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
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
            <label
              htmlFor="bad-phone"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Phone
            </label>
            <input
              className="errorid-input"
              id="bad-phone"
              type="tel"
              value={formState.phone}
              onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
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
            className="errorid-btn"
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
            Submit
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
          × The error message is vague and doesn't specify which fields failed. Users
          must manually search the form to find the problems. Keyboard users have no way
          to jump directly to the errored fields.
        </p>
      </div>
    </>
  )
}

export default function ErrorIdentification() {
  const description =
    'Users must be able to identify form errors clearly, and errors must be connected to their specific fields. Error messages should be presented in an error summary at the top with keyboard-navigable links that focus the problematic field, and each field should have a visible error indicator with text connected via aria-describedby.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Form errors are a critical accessibility point. When errors occur, users need
        to understand: (1) What went wrong? (2) Where did it go wrong? (3) How do I fix
        it? A vague red banner saying "There are errors" fails all three criteria,
        leaving users frustrated and unable to complete the task.
      </p>

      <p style={{ marginBottom: '16px' }}>
        For keyboard and screen reader users, the ability to navigate to errored fields
        is essential. Without an error summary with navigable links, a keyboard user
        must tab through the entire form again to find which fields failed. A screen
        reader user may not even realize where the error occurred without explicit
        aria-describedby connections.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Problem with Vague Error Messages
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Consider a user with dyslexia using a form to register for a service. If the
        error says only "Invalid input," they may not understand what to change. If they
        use a screen reader, they might not even know which field has the error. This
        creates a barrier to completing essential online tasks.
      </p>

      <p style={{ marginBottom: '16px' }}>
        Similarly, a user with ADHD benefits from specific, actionable feedback. Instead
        of "Please try again," they need: "Email must include @ symbol. For example:
        name@example.com."
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Best Practice: Error Summary + Field-Level Errors
      </h3>
      <p style={{ marginBottom: '16px' }}>
        The accessible pattern combines two techniques: (1) an error summary section at
        the top of the form with links to each errored field, and (2) inline error text
        on each field connected via aria-describedby. This ensures keyboard users can
        jump to errors, and screen reader users understand the connection between errors
        and fields.
      </p>

      <p style={{ marginBottom: '16px' }}>
        The error summary should have <code>role="alert"</code> and{' '}
        <code>aria-live="polite"</code> so screen readers announce it immediately when
        it appears. Error links should be keyboard-navigable buttons that focus their
        corresponding field.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Color is Not Enough
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Some developers use only red borders or red text to indicate errors. This fails
        for users with color blindness, who may not see the error at all. Always
        combine color with text, icons, or border patterns. In the good example above,
        we use red borders, red text, and an error icon all together.
      </p>

      <p>
        Error identification is a Level A criterion because it's a fundamental part of
        making forms usable. If users can't identify errors, they can't complete the
        form, period.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G83',
      description:
        'Providing text descriptions to identify required fields that are not labeled as (required).',
    },
    {
      id: 'G85',
      description:
        'Providing a text description when user input fails validation — tell users what went wrong and how to fix it.',
    },
    {
      id: 'ARIA21',
      description:
        'Using aria-invalid to indicate an error field — helps screen reader users understand which fields have errors.',
    },
  ]

  const goodCode = `<form onSubmit={handleSubmit}>
  {/* Error Summary */}
  <div role="alert" aria-live="polite">
    <h2>Please correct the following errors:</h2>
    <ul>
      <li>
        <button onClick={() => focusField('email')}>
          Email: must include @ symbol
        </button>
      </li>
    </ul>
  </div>

  {/* Field with Error */}
  <label htmlFor="email">Email *</label>
  <input
    id="email"
    aria-describedby="error-email"
    aria-invalid={!!errors.email}
    style={{ border: errors.email ? '2px solid #f87171' : '...' }}
  />
  <div id="error-email">
    {errors.email}
  </div>
</form>`

  const badCode = `<form onSubmit={handleSubmit}>
  {/* Vague Error Banner */}
  <div style={{ background: '#fee2e2' }}>
    There are errors in the form. Please try again.
  </div>

  {/* Field with No Error Indication */}
  <label htmlFor="email">Email</label>
  <input id="email" />
  {/* No aria-describedby, no aria-invalid, no error text */}
</form>`

  return (
    <ExamplePair
      criterion="3.3.1"
        testing="partial"
      level="A"
      title="Error Identification"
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
          criterion: '3.3.3',
          path: '/understandable/error-suggestion',
          label: 'Error Suggestion',
          reason: 'Error guidance and feedback',
        },
        {
          criterion: '3.3.2',
          path: '/understandable/labels-or-instructions',
          label: 'Labels or Instructions',
          reason: 'Prevent errors with clear labels',
        },
      ]}
    />
  )
}
