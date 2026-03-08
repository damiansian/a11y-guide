import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Purchase form with review step
function GoodExample() {
  const [step, setStep] = useState('form') // 'form', 'review', 'complete'
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    address: '123 Main St',
    city: 'Springfield',
    zip: '12345',
    cardLast4: '4242',
  })

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleReview = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.address) {
      setStep('review')
    }
  }

  const handleConfirm = (e) => {
    e.preventDefault()
    setStep('complete')
  }

  const handleEdit = () => {
    setStep('form')
  }

  const handleReset = () => {
    setStep('form')
    setFormData({
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St',
      city: 'Springfield',
      zip: '12345',
      cardLast4: '4242',
    })
  }

  if (step === 'complete') {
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
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>✓</div>
        <p style={{ color: 'var(--color-good)', fontWeight: '600', fontSize: '16px' }}>
          Order Confirmed!
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '8px' }}>
          Order #12345 has been placed and is being processed.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>
          Confirmation sent to {formData.email}
        </p>
        <button
          className="errorprev-btn"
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
          Place Another Order
        </button>
      </div>
    )
  }

  if (step === 'review') {
    return (
      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-good-border)',
          borderRadius: '8px',
          padding: '20px',
        }}
      >
        <h3 style={{ marginBottom: '16px', fontSize: '16px' }}>Review Your Order</h3>

        <div
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: '6px',
            padding: '16px',
            marginBottom: '16px',
          }}
        >
          <h4 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px' }}>
            Shipping Address
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0' }}>
            {formData.name}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0' }}>
            {formData.address}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0' }}>
            {formData.city}, {formData.zip}
          </p>
        </div>

        <div
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: '6px',
            padding: '16px',
            marginBottom: '16px',
          }}
        >
          <h4 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px' }}>
            Contact & Payment
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0' }}>
            Email: {formData.email}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0' }}>
            Card ending in: ••••{formData.cardLast4}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="errorprev-btn"
            onClick={handleConfirm}
            style={{
              padding: '10px 16px',
              background: 'var(--color-good)',
              color: '#0a0e1a',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              flex: 1,
            }}
          >
            Confirm & Complete Order
          </button>
          <button
            className="errorprev-btn"
            onClick={handleEdit}
            style={{
              padding: '10px 16px',
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              flex: 1,
            }}
          >
            Edit Order
          </button>
        </div>

        <p
          style={{
            fontSize: '12px',
            color: '#94a3b8',
            marginTop: '12px',
            lineHeight: '1.6',
          }}
        >
          Review your information before submitting. You can edit your order or confirm
          to proceed.
        </p>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .errorprev-input:focus-visible,
        .errorprev-btn:focus-visible {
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
        <form onSubmit={handleReview}>
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="good-name"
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
              className="errorprev-input"
              id="good-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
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
              htmlFor="good-email"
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
              className="errorprev-input"
              id="good-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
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
              htmlFor="good-address"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Address
            </label>
            <input
              className="errorprev-input"
              id="good-address"
              type="text"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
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
            className="errorprev-btn"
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
            Continue to Review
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
          ✓ Form has a review step before final submission. Users can see all data and
          confirm or edit before the order is processed. This prevents accidental
          submissions and allows correction of mistakes.
        </p>
      </div>
    </>
  )
}

// Bad example: Immediate processing on submit, no review
function BadExample() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
  })

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.address) {
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', address: '' })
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
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>✓</div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '16px' }}>
          Order Placed!
        </p>
        <p style={{ color: '#f87171', fontSize: '13px', marginTop: '8px' }}>
          (No way to undo or change your order)
        </p>
        <button
          className="errorprev-btn"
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
          Place Another Order
        </button>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .errorprev-input:focus-visible,
        .errorprev-btn:focus-visible {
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
              className="errorprev-input"
              id="bad-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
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
              className="errorprev-input"
              id="bad-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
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
              htmlFor="bad-address"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontWeight: '600',
                color: 'var(--color-text)',
              }}
            >
              Address
            </label>
            <input
              className="errorprev-input"
              id="bad-address"
              type="text"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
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
            className="errorprev-btn"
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
            Place Order Now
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
          × Submitting immediately processes the order with no review or confirmation
          step. If you made a mistake (wrong address, typo in email), there's no way to
          cancel or change the order. This is risky for both users and the business.
        </p>
      </div>
    </>
  )
}

export default function ErrorPrevention() {
  const description =
    'For forms involving legal commitments, financial transactions, or significant data (account deletion, medical decisions), users must have the ability to review all their data before submission and to prevent errors. This can be achieved through a review step, checkboxes requiring confirmation, or the ability to reverse the transaction.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Error prevention for sensitive operations is a legal and ethical requirement.
        Imagine a user accidentally submitting an order for the wrong address, or
        accidentally deleting their account, with no way to undo it. These are
        catastrophic failures, especially for users with cognitive disabilities, ADHD,
        or tremors who might accidentally click the submit button.
      </p>

      <p style={{ marginBottom: '16px' }}>
        WCAG 3.3.4 specifically applies to forms that: (1) cause legal obligations or
        financial transactions to occur, (2) modify or delete user data, or (3) submit
        user test responses. For these critical operations, a review step or confirmation
        is not optional—it's required for accessibility and compliance.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impacts
      </h3>
      <p style={{ marginBottom: '16px' }}>
        A user with a tremor accidentally submits an order for 100 units instead of 10.
        Without a review step, the order goes through and they're charged. A user with
        ADHD accidentally clicks "Delete Account" while trying to close a tab. Without
        an undo option, their entire account and data are gone.
      </p>

      <p style={{ marginBottom: '16px' }}>
        For a 70-year-old user with declining vision, squinting at a small form, a
        review step prevents costly mistakes. This isn't just about accessibility—it's
        about reducing mistakes for all users.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Common Error Prevention Patterns
      </h3>
      <p style={{ marginBottom: '16px' }}>
        <strong>1. Review Step:</strong> Show all entered data and require users to
        confirm ("Confirm & Place Order") before processing.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>2. Confirmation Checkbox:</strong> Require an explicit checkbox like "I
        understand this will delete my account and this cannot be undone" before the
        submit button is enabled.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>3. Reversibility:</strong> Allow users to undo the action within a time
        window (e.g., "Order placed. Click here to cancel within 30 seconds").
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>4. Multi-Step Forms:</strong> Break sensitive forms into smaller steps,
        each requiring explicit confirmation.
      </p>

      <p>
        The best practice combines two or more of these. A critical form (like account
        deletion) should have a review step, a confirmation checkbox, AND an undo option.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G98',
      description:
        'Providing the ability for the user to review and correct answers before submitting.',
    },
    {
      id: 'G99',
      description:
        'Providing the ability to recover deleted information.',
    },
    {
      id: 'G168',
      description:
        'Requesting confirmation to continue with selected action.',
    },
  ]

  const goodCode = `// Step 1: Form
const [step, setStep] = useState('form')

const handleReview = () => {
  setStep('review')
}

// Step 2: Review page
{step === 'review' && (
  <div>
    <h2>Review Your Order</h2>
    <p>Name: {formData.name}</p>
    <p>Email: {formData.email}</p>
    <p>Address: {formData.address}</p>
    
    <button onClick={handleConfirm}>
      Confirm & Complete Order
    </button>
    <button onClick={() => setStep('form')}>
      Edit Order
    </button>
  </div>
)}

// Step 3: Confirmation
{step === 'complete' && (
  <div>Order Placed! Confirmation sent to {formData.email}</div>
)}`

  const badCode = `<form onSubmit={handleSubmit}>
  <input ... />
  <input ... />
  <input ... />
  
  {/* Immediate submission, no review */}
  <button type="submit">Place Order Now</button>
  
  {/* User data is processed immediately with no 
      confirmation or undo option */}
</form>`

  return (
    <ExamplePair
      criterion="3.3.4"
        testing="manual"
      level="AA"
      title="Error Prevention (Legal, Financial, Data)"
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
          reason: 'Provide correction guidance',
        },
        {
          criterion: '3.3.7',
          path: '/understandable/redundant-entry',
          label: 'Redundant Entry',
          reason: 'Avoid re-entry on errors',
        },
      ]}
    />
  )
}
