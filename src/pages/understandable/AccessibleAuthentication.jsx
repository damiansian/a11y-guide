import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Login allowing password managers and paste
function GoodExample() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [method, setMethod] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username && password) {
      setAuthenticated(true)
      setMethod('password')
    }
  }

  const handleBiometric = () => {
    if (username) {
      setAuthenticated(true)
      setMethod('biometric')
    }
  }

  const handleReset = () => {
    setUsername('')
    setPassword('')
    setShowPassword(false)
    setAuthenticated(false)
    setMethod(null)
  }

  if (authenticated) {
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
        <div style={{ fontSize: '28px', marginBottom: '12px' }}>✓</div>
        <p style={{ color: 'var(--color-good)', fontWeight: '600' }}>
          Authenticated Successfully!
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '8px' }}>
          {method === 'biometric' ? 'Using biometric authentication' : 'Using password authentication'}
        </p>
        <button
          className="authmin-btn"
          onClick={handleReset}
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
          Log Out
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .authmin-input:focus-visible,
        .authmin-btn:focus-visible {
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
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="good-username"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Username or Email
            </label>
            <input
              className="authmin-input"
              id="good-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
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
            <p
              style={{
                fontSize: '11px',
                color: '#4ade80',
                marginTop: '4px',
              }}
            >
              Password managers can auto-fill this field
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="good-password"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Password
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <input
                className="authmin-input"
                id="good-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              />
              <button
                className="authmin-btn"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  padding: '8px 12px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-primary)',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '600',
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <p
              style={{
                fontSize: '11px',
                color: '#4ade80',
                marginTop: '4px',
              }}
            >
              Copy/paste enabled. Password managers supported.
            </p>
          </div>

          <button
            className="authmin-btn"
            type="submit"
            style={{
              width: '100%',
              padding: '10px 20px',
              background: 'var(--color-good)',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              marginBottom: '12px',
            }}
          >
            Sign In
          </button>
        </form>

        {/* Alternative authentication method */}
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: '16px',
            marginTop: '16px',
          }}
        >
          <p
            style={{
              fontSize: '12px',
              color: 'var(--color-text-muted)',
              marginBottom: '12px',
              textAlign: 'center',
            }}
          >
            Or use alternative authentication:
          </p>
          <button
            className="authmin-btn"
            onClick={handleBiometric}
            disabled={!username}
            style={{
              width: '100%',
              padding: '10px 20px',
              background: username ? 'var(--color-primary)' : '#4a5568',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
            }}
          >
            🔒 Use Biometric / Passkey
          </button>
        </div>

        <p
          style={{
            fontSize: '12px',
            color: '#4ade80',
            marginTop: '16px',
            lineHeight: '1.6',
          }}
        >
          ✓ No autocomplete="off". Paste is enabled. Password managers work. Alternative
          authentication (biometric/passkey) is available. No cognitive function tests
          required.
        </p>
      </div>
    </>
  )
}

// Bad example: Blocks paste, disables autocomplete, has cognitive test
function BadExample() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [answer, setAnswer] = useState('')
  const [blocked, setBlocked] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)

  // Block paste via clipboard event
  const handlePaste = (e) => {
    e.preventDefault()
    setBlocked(true)
  }

  // Block autofill/password managers: reject any change that adds more than
  // 1 character at a time (typed input = 1 char, autofill = entire string)
  const guardedChange = (prev, setter) => (e) => {
    const next = e.target.value
    if (next.length - prev.length > 1) {
      setBlocked(true)
      setter('')
      return
    }
    setter(next)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username && password && answer === 'Elephant') {
      setAuthenticated(true)
    }
  }

  const handleReset = () => {
    setUsername('')
    setPassword('')
    setAnswer('')
    setBlocked(false)
    setAuthenticated(false)
  }

  if (authenticated) {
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
        <div style={{ fontSize: '28px', marginBottom: '12px' }}>✓</div>
        <p style={{ color: 'var(--color-text-muted)' }}>Authenticated!</p>
        <button
          className="authmin-btn"
          onClick={handleReset}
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
          Log Out
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .authmin-input:focus-visible,
        .authmin-btn:focus-visible {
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
        {blocked && (
          <div
            role="alert"
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '2px solid #f87171',
              borderRadius: '6px',
              padding: '12px',
              marginBottom: '16px',
              color: '#f87171',
              fontSize: '13px',
            }}
          >
            Pasting and autofill are not allowed. Please type your credentials manually.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="bad-username"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Username
            </label>
            <input
              className="authmin-input"
              id="bad-username"
              type="text"
              value={username}
              onChange={guardedChange(username, setUsername)}
              onPaste={handlePaste}
              autoComplete="off"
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
              htmlFor="bad-password"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Password
            </label>
            <input
              className="authmin-input"
              id="bad-password"
              type="password"
              value={password}
              onChange={guardedChange(password, setPassword)}
              onPaste={handlePaste}
              autoComplete="off"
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
            <p
              style={{
                fontSize: '11px',
                color: '#f87171',
                marginTop: '4px',
              }}
            >
              Pasting and autofill are blocked
            </p>
          </div>

          {/* Cognitive function test CAPTCHA */}
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="bad-captcha"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Security Question: Which of these has more than 3 letters?
            </label>
            <div
              style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '8px',
              }}
            >
              {['Cat', 'Dog', 'Elephant'].map((word) => (
                <button
                  className="authmin-btn"
                  key={word}
                  type="button"
                  onClick={() => setAnswer(word)}
                  style={{
                    padding: '6px 12px',
                    background: answer === word ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: answer === word ? '#0a0e1a' : 'var(--color-text)',
                    border: `2px solid ${answer === word ? 'var(--color-primary)' : 'var(--color-input-border)'}`,
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600',
                  }}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          <button
            className="authmin-btn"
            type="submit"
            style={{
              width: '100%',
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
            Sign In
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
          × autocomplete="off" blocks password managers. Paste is blocked. Cognitive
          function test (CAPTCHA) requires reasoning/comparison, violating 3.3.8. Users
          with dyscalculia or certain cognitive disabilities cannot pass this test.
        </p>
      </div>
    </>
  )
}

export default function AccessibleAuthentication() {
  const description =
    'Authentication forms must not block assistive technology like password managers or prevent users from pasting passwords. Users must not be required to pass cognitive function tests (like CAPTCHAs, math problems, or logic puzzles) to authenticate. Alternative authentication methods (biometric, passkeys) should be offered when possible.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Authentication is the first gate to accessing digital services. When that gate
        is inaccessible, millions of people are locked out. Blocking password managers
        locks out users with memory disabilities. Blocking paste locks out users with
        tremors or motor disabilities. Requiring cognitive tests locks out users with
        dyscalculia, dyslexia, or intellectual disabilities.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This is a Level AA criterion in WCAG 2.2 because authentication is
        non-negotiable. You can't use a service if you can't log in. Every barrier to
        authentication is a barrier to digital inclusion and, in many cases, a violation
        of disability rights laws.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Password Manager Issue
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Password managers are not just a convenience—they're an accessibility feature.
        Users with memory impairments rely on password managers to remember complex
        passwords. Users with dyslexia use them to avoid typos. When a developer adds
        <code>autocomplete="off"</code>, they're explicitly blocking this assistive
        technology.
      </p>

      <p style={{ marginBottom: '16px' }}>
        The W3C explicitly says: "Turn off autocomplete only if there is an excellent
        reason to do so." Blocking password managers is not an excellent reason. In fact,
        it's a security anti-pattern—secure passwords are long and random, and users can
        only remember them with manager help.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Paste-Blocking Problem
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Some developers disable paste in password fields thinking it increases security.
        This is false. Password managers paste, web browsers paste, and users paste. The
        only thing disabling paste does is break accessibility.
      </p>

      <p style={{ marginBottom: '16px' }}>
        A user with a tremor can't type a complex password. They copy one from their
        manager and paste it. If paste is blocked, they're locked out. A user with
        dyslexia who painfully types their password once can't use copy-paste to reduce
        errors.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Cognitive Test Problem
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Security questions that require reasoning ("Which has more letters: Cat or
        Elephant?") are cognitive function tests. They lock out users with:
        <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
          <li>Dyscalculia (difficulty with numbers/logic)</li>
          <li>Dyslexia (difficulty reading/letter counting)</li>
          <li>Intellectual disabilities</li>
          <li>Dementia or age-related cognitive decline</li>
        </ul>
      </p>

      <p style={{ marginBottom: '16px' }}>
        WCAG 2.2 explicitly requires that authentication not rely on cognitive tests.
        Use simple security questions ("What city were you born in?") or better yet,
        biometric or passkey authentication.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Best Practices
      </h3>
      <p style={{ marginBottom: '16px' }}>
        <strong>1. Allow Password Managers:</strong> Never use{' '}
        <code>autocomplete="off"</code> or <code>autocomplete="new-password"</code> on
        username fields. Use <code>autocomplete="username"</code> and{' '}
        <code>autocomplete="current-password"</code> to help, not hinder.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>2. Allow Paste:</strong> Let users paste passwords. Show a "Show/Hide"
        toggle for visibility instead.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>3. Skip Cognitive Tests:</strong> Don't use CAPTCHAs, math problems, or
        logic puzzles. Use accessible alternatives like image recognition, time-based
        tokens, or biometric auth.
      </p>

      <p>
        <strong>4. Offer Alternatives:</strong> Provide biometric, passkey, or email link
        authentication as options. These are more secure and more accessible.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G218',
      description:
        'Email link authentication — send a link to verify email without password-based login.',
    },
    {
      id: 'H100',
      description:
        'Providing properly marked up email and password inputs with correct autocomplete attributes.',
    },
    {
      id: 'G219',
      description:
        'Ensuring that an alternative authentication method is available that does not rely on a cognitive function test.',
    },
  ]

  const goodCode = `{/* Allow password managers */}
<input
  id="username"
  autoComplete="username"
/>

<input
  id="password"
  type="password"
  autoComplete="current-password"
/>

{/* NO autocomplete="off" */}
{/* NO onPaste handlers that prevent paste */}

{/* Offer Show/Hide toggle instead of blocking paste */}
<button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? 'Hide' : 'Show'}
</button>

{/* Provide biometric alternative */}
<button type="button" onClick={handleBiometric}>
  Use Fingerprint
</button>`

  const badCode = `{/* Block password managers */}
<input
  id="username"
  autoComplete="off"
/>

{/* Block paste */}
<input
  id="password"
  type="password"
  onPaste={(e) => e.preventDefault()}
/>

{/* Cognitive function test (non-conforming) */}
<label>Which has more than 3 letters?</label>
<button>Cat</button>
<button>Dog</button>
<button>Elephant</button>`

  return (
    <ExamplePair
      criterion="3.3.8"
        testing="manual"
      level="AA"
      title="Accessible Authentication (Minimum)"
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
          criterion: '3.3.7',
          path: '/understandable/redundant-entry',
          label: 'Redundant Entry',
          reason: 'Allow password managers and paste',
        },
      ]}
    />
  )
}
