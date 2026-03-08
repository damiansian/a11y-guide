import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Checkbox to auto-fill shipping from billing
function GoodExample() {
  const [formData, setFormData] = useState({
    billingName: 'John Doe',
    billingAddress: '123 Main St',
    billingCity: 'Springfield',
    billingZip: '12345',
    shippingName: 'John Doe',
    shippingAddress: '123 Main St',
    shippingCity: 'Springfield',
    shippingZip: '12345',
  })
  const [sameAddress, setSameAddress] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const handleBillingChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
    if (sameAddress) {
      const shippingField = field.replace('billing', 'shipping')
      setFormData((prev) => ({ ...prev, [shippingField]: value }))
    }
  }

  const handleShippingChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSameAddressChange = (checked) => {
    setSameAddress(checked)
    if (checked) {
      setFormData({
        ...formData,
        shippingName: formData.billingName,
        shippingAddress: formData.billingAddress,
        shippingCity: formData.billingCity,
        shippingZip: formData.billingZip,
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData({
      billingName: 'John Doe',
      billingAddress: '123 Main St',
      billingCity: 'Springfield',
      billingZip: '12345',
      shippingName: 'John Doe',
      shippingAddress: '123 Main St',
      shippingCity: 'Springfield',
      shippingZip: '12345',
    })
    setSubmitted(false)
    setSameAddress(true)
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
          Checkout Complete!
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginTop: '8px' }}>
          Order will be shipped to:
        </p>
        <p style={{ color: 'var(--color-text)', fontSize: '13px', marginTop: '6px' }}>
          {formData.shippingName}
          <br />
          {formData.shippingAddress}
          <br />
          {formData.shippingCity}, {formData.shippingZip}
        </p>
        <button
          className="redundant-btn"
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
          Start Over
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .redundant-input:focus-visible,
        .redundant-checkbox:focus-visible,
        .redundant-btn:focus-visible {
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
          {/* Billing Section */}
          <fieldset style={{ border: 'none', padding: 0, marginBottom: '24px' }}>
            <legend
              style={{
                fontSize: '15px',
                fontWeight: '600',
                color: 'var(--color-text)',
                marginBottom: '12px',
              }}
            >
              Billing Address
            </legend>

            <div style={{ marginBottom: '14px' }}>
              <label
                htmlFor="good-billing-name"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                  color: 'var(--color-text)',
                }}
              >
                Name
              </label>
              <input
                className="redundant-input"
                id="good-billing-name"
                type="text"
                value={formData.billingName}
                onChange={(e) => handleBillingChange('billingName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label
                htmlFor="good-billing-address"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                  color: 'var(--color-text)',
                }}
              >
                Address
              </label>
              <input
                className="redundant-input"
                id="good-billing-address"
                type="text"
                value={formData.billingAddress}
                onChange={(e) => handleBillingChange('billingAddress', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label
                htmlFor="good-billing-city"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                  color: 'var(--color-text)',
                }}
              >
                City
              </label>
              <input
                className="redundant-input"
                id="good-billing-city"
                type="text"
                value={formData.billingCity}
                onChange={(e) => handleBillingChange('billingCity', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label
                htmlFor="good-billing-zip"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                  color: 'var(--color-text)',
                }}
              >
                ZIP Code
              </label>
              <input
                className="redundant-input"
                id="good-billing-zip"
                type="text"
                value={formData.billingZip}
                onChange={(e) => handleBillingChange('billingZip', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </fieldset>

          {/* Checkbox to use billing address for shipping */}
          <div
            style={{
              background: 'rgba(74, 222, 128, 0.1)',
              border: '1px solid var(--color-good-border)',
              borderRadius: '6px',
              padding: '12px',
              marginBottom: '20px',
            }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                color: 'var(--color-text)',
              }}
            >
              <input
                className="redundant-checkbox"
                type="checkbox"
                checked={sameAddress}
                onChange={(e) => handleSameAddressChange(e.target.checked)}
                style={{
                  width: '16px',
                  height: '16px',
                  cursor: 'pointer',
                }}
              />
              Ship to same address as billing
            </label>
          </div>

          {/* Shipping Section (only if different) */}
          {!sameAddress && (
            <fieldset style={{ border: 'none', padding: 0, marginBottom: '24px' }}>
              <legend
                style={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: 'var(--color-text)',
                  marginBottom: '12px',
                }}
              >
                Shipping Address
              </legend>

              <div style={{ marginBottom: '14px' }}>
                <label
                  htmlFor="good-shipping-name"
                  style={{
                    display: 'block',
                    marginBottom: '4px',
                    fontSize: '13px',
                    color: 'var(--color-text)',
                  }}
                >
                  Name
                </label>
                <input
                  className="redundant-input"
                  id="good-shipping-name"
                  type="text"
                  value={formData.shippingName}
                  onChange={(e) => handleShippingChange('shippingName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'var(--color-surface)',
                    border: '2px solid var(--color-input-border)',
                    borderRadius: '4px',
                    color: 'var(--color-text)',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label
                  htmlFor="good-shipping-address"
                  style={{
                    display: 'block',
                    marginBottom: '4px',
                    fontSize: '13px',
                    color: 'var(--color-text)',
                  }}
                >
                  Address
                </label>
                <input
                  className="redundant-input"
                  id="good-shipping-address"
                  type="text"
                  value={formData.shippingAddress}
                  onChange={(e) => handleShippingChange('shippingAddress', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'var(--color-surface)',
                    border: '2px solid var(--color-input-border)',
                    borderRadius: '4px',
                    color: 'var(--color-text)',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label
                  htmlFor="good-shipping-city"
                  style={{
                    display: 'block',
                    marginBottom: '4px',
                    fontSize: '13px',
                    color: 'var(--color-text)',
                  }}
                >
                  City
                </label>
                <input
                  className="redundant-input"
                  id="good-shipping-city"
                  type="text"
                  value={formData.shippingCity}
                  onChange={(e) => handleShippingChange('shippingCity', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'var(--color-surface)',
                    border: '2px solid var(--color-input-border)',
                    borderRadius: '4px',
                    color: 'var(--color-text)',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label
                  htmlFor="good-shipping-zip"
                  style={{
                    display: 'block',
                    marginBottom: '4px',
                    fontSize: '13px',
                    color: 'var(--color-text)',
                  }}
                >
                  ZIP Code
                </label>
                <input
                  className="redundant-input"
                  id="good-shipping-zip"
                  type="text"
                  value={formData.shippingZip}
                  onChange={(e) => handleShippingChange('shippingZip', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'var(--color-surface)',
                    border: '2px solid var(--color-input-border)',
                    borderRadius: '4px',
                    color: 'var(--color-text)',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </fieldset>
          )}

          <button
            className="redundant-btn"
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
              width: '100%',
            }}
          >
            Complete Checkout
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
          ✓ Checkbox allows users to auto-fill shipping address from billing. Users don't
          have to type the same information twice. If addresses differ, shipping section
          appears with pre-filled data.
        </p>
      </div>
    </>
  )
}

// Bad example: Separate billing and shipping with no auto-fill
function BadExample() {
  const [formData, setFormData] = useState({
    billingName: '',
    billingAddress: '',
    billingCity: '',
    billingZip: '',
    shippingName: '',
    shippingAddress: '',
    shippingCity: '',
    shippingZip: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (
      formData.billingName &&
      formData.shippingName &&
      formData.billingAddress &&
      formData.shippingAddress
    ) {
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setFormData({
      billingName: '',
      billingAddress: '',
      billingCity: '',
      billingZip: '',
      shippingName: '',
      shippingAddress: '',
      shippingCity: '',
      shippingZip: '',
    })
    setSubmitted(false)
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
        <p style={{ color: 'var(--color-text-muted)' }}>Order submitted!</p>
        <button
          className="redundant-btn"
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
          Start Over
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .redundant-input:focus-visible,
        .redundant-btn:focus-visible {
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
          <fieldset style={{ border: 'none', padding: 0, marginBottom: '20px' }}>
            <legend
              style={{
                fontSize: '15px',
                fontWeight: '600',
                color: 'var(--color-text)',
                marginBottom: '12px',
              }}
            >
              Billing Address
            </legend>

            <div style={{ marginBottom: '12px' }}>
              <label
                htmlFor="bad-billing-name"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                Name
              </label>
              <input
                className="redundant-input"
                id="bad-billing-name"
                type="text"
                value={formData.billingName}
                onChange={(e) => handleChange('billingName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label
                htmlFor="bad-billing-address"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                Address
              </label>
              <input
                className="redundant-input"
                id="bad-billing-address"
                type="text"
                value={formData.billingAddress}
                onChange={(e) => handleChange('billingAddress', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label
                htmlFor="bad-billing-city"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                City
              </label>
              <input
                className="redundant-input"
                id="bad-billing-city"
                type="text"
                value={formData.billingCity}
                onChange={(e) => handleChange('billingCity', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label
                htmlFor="bad-billing-zip"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                ZIP Code
              </label>
              <input
                className="redundant-input"
                id="bad-billing-zip"
                type="text"
                value={formData.billingZip}
                onChange={(e) => handleChange('billingZip', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </fieldset>

          <fieldset style={{ border: 'none', padding: 0, marginBottom: '20px' }}>
            <legend
              style={{
                fontSize: '15px',
                fontWeight: '600',
                color: 'var(--color-text)',
                marginBottom: '12px',
              }}
            >
              Shipping Address
            </legend>

            <div style={{ marginBottom: '12px' }}>
              <label
                htmlFor="bad-shipping-name"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                Name
              </label>
              <input
                className="redundant-input"
                id="bad-shipping-name"
                type="text"
                value={formData.shippingName}
                onChange={(e) => handleChange('shippingName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label
                htmlFor="bad-shipping-address"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                Address
              </label>
              <input
                className="redundant-input"
                id="bad-shipping-address"
                type="text"
                value={formData.shippingAddress}
                onChange={(e) => handleChange('shippingAddress', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label
                htmlFor="bad-shipping-city"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                City
              </label>
              <input
                className="redundant-input"
                id="bad-shipping-city"
                type="text"
                value={formData.shippingCity}
                onChange={(e) => handleChange('shippingCity', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label
                htmlFor="bad-shipping-zip"
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  fontSize: '13px',
                }}
              >
                ZIP Code
              </label>
              <input
                className="redundant-input"
                id="bad-shipping-zip"
                type="text"
                value={formData.shippingZip}
                onChange={(e) => handleChange('shippingZip', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--color-surface)',
                  border: '2px solid var(--color-input-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </fieldset>

          <button
            className="redundant-btn"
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
              width: '100%',
            }}
          >
            Complete Checkout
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
          × Users must type out the entire address twice—once for billing, once for
          shipping. No auto-fill option. Users with motor disabilities or arthritis find
          this unnecessarily burdensome. This creates friction and increases form
          abandonment.
        </p>
      </div>
    </>
  )
}

export default function RedundantEntry() {
  const description =
    'Users should not be required to enter the same information multiple times within a form or across forms in a series. If previously entered data is needed again, it should be automatically filled in (with user permission) or made easily selectable through checkboxes or dropdowns.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Redundant data entry is a barrier for multiple groups of users. A user with
        arthritis or a tremor finds typing the same address twice painful and
        exhausting. A user with dyslexia, who struggles with spelling, now has to spell
        words correctly twice. A user with ADHD, who loses focus easily, now has to stay
        focused for twice as long.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This criterion isn't about accessibility for a specific disability—it's about
        respecting everyone's time and effort. Removing redundant entry reduces form
        abandonment, decreases errors, and improves the experience for all users.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Common Scenarios
      </h3>
      <p style={{ marginBottom: '16px' }}>
        <strong>Scenario 1: Checkout Forms</strong> - Shipping and billing addresses are
        often the same. A checkbox "Ship to billing address" eliminates redundancy.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Scenario 2: Password Confirmation</strong> - Users must confirm a new
        password. This is necessary for verification, but show a "Show/Hide" toggle so
        they can verify their work without re-typing.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Scenario 3: Multi-Step Forms</strong> - If a user fills in their email
        in step 1, it should appear again in step 2 without them having to re-type it.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Scenario 4: Repeated Registrations</strong> - If a user registered for
        an account 6 months ago and now needs to register again, auto-fill their
        previously entered data if available.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Implementation Patterns
      </h3>
      <p style={{ marginBottom: '16px' }}>
        <strong>1. Auto-Fill Checkboxes:</strong> "Ship to billing address" automatically
        copies data. Users can still edit if needed.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>2. Dropdowns:</strong> Let users select previously entered addresses from a
        dropdown instead of re-typing.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>3. Browser Autofill:</strong> Use proper input types and autocomplete
        attributes so browsers can auto-fill common fields like name and email.
      </p>

      <p>
        The key principle: If you ask for the same information twice, provide a mechanism
        to avoid re-entry. Users appreciate the efficiency, and it's a low-lift
        accessibility win.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G221',
      description:
        'Providing data from a previous step in a process — auto-fill previously entered data.',
    },
    {
      id: 'H100',
      description:
        'Providing properly marked up input fields with autocomplete attributes — lets the browser auto-fill known values.',
    },
    {
      id: 'G198',
      description:
        'Providing a way for the user to review and correct answers before submitting — relates to reducing re-entry from errors.',
    },
  ]

  const goodCode = `<input
  id="billing-address"
  value={billingAddress}
  onChange={(e) => {
    setBillingAddress(e.target.value)
    if (sameAddress) {
      setShippingAddress(e.target.value)
    }
  }}
/>

<label>
  <input
    type="checkbox"
    checked={sameAddress}
    onChange={(e) => {
      setSameAddress(e.target.checked)
      if (e.target.checked) {
        setShippingAddress(billingAddress)
      }
    }}
  />
  Ship to same address
</label>

{/* Shipping address auto-populated if checkbox is checked */}
{!sameAddress && (
  <input
    id="shipping-address"
    value={shippingAddress}
    onChange={(e) => setShippingAddress(e.target.value)}
  />
)}`

  const badCode = `{/* User must type full address twice */}
<input id="billing-address" />
<input id="billing-city" />
<input id="billing-zip" />

<input id="shipping-address" />
<input id="shipping-city" />
<input id="shipping-zip" />

{/* No auto-fill, no checkbox,
    no way to avoid redundant entry */}`

  return (
    <ExamplePair
      criterion="3.3.7"
        testing="manual"
      level="A"
      title="Redundant Entry"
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
          criterion: '3.3.2',
          path: '/understandable/labels-or-instructions',
          label: 'Labels or Instructions',
          reason: 'Clear labeling supports data reuse',
        },
        {
          criterion: '3.3.4',
          path: '/understandable/error-prevention',
          label: 'Error Prevention',
          reason: 'Reduce errors by preventing re-entry',
        },
      ]}
    />
  )
}
