import { useRef, useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Good example: Form with inline help text via aria-describedby — no dialogs on focus
function GoodExample() {
  const inputStyle = {
    width: '100%',
    padding: '10px',
    background: 'var(--color-surface)',
    border: '2px solid var(--color-input-border)',
    borderRadius: '6px',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
    transition: 'border-color 150ms ease',
  }

  const helpStyle = {
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    marginTop: '4px',
    lineHeight: '1.5',
  }

  return (
    <div
      style={{
        background: 'var(--color-surface-raised)',
        border: '2px solid var(--color-good-border)',
        borderRadius: '8px',
        padding: '20px',
      }}
    >
      <p
        style={{
          fontSize: '12px',
          color: 'var(--color-text-muted)',
          marginBottom: '16px',
          lineHeight: '1.5',
        }}
      >
        Tab through these fields. Help text is always visible — no dialogs appear.
      </p>

      <form>
        <div style={{ marginBottom: '16px' }}>
          <label
            htmlFor="good-name"
            style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--color-text)',
            }}
          >
            Full Name
          </label>
          <input
            id="good-name"
            type="text"
            placeholder="Enter full name"
            aria-describedby="good-name-help"
            className="onfocus-input"
            style={inputStyle}
          />
          <p id="good-name-help" style={helpStyle}>
            Enter your full legal name as it appears on your ID.
          </p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label
            htmlFor="good-email"
            style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--color-text)',
            }}
          >
            Email
          </label>
          <input
            id="good-email"
            type="email"
            placeholder="Enter email"
            aria-describedby="good-email-help"
            className="onfocus-input"
            style={inputStyle}
          />
          <p id="good-email-help" style={helpStyle}>
            We will send a confirmation link to this address.
          </p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label
            htmlFor="good-phone"
            style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--color-text)',
            }}
          >
            Phone
          </label>
          <input
            id="good-phone"
            type="tel"
            placeholder="Enter phone number"
            aria-describedby="good-phone-help"
            className="onfocus-input"
            style={inputStyle}
          />
          <p id="good-phone-help" style={helpStyle}>
            Include area code. International format accepted.
          </p>
        </div>
      </form>

      <div
        style={{
          marginTop: '8px',
          padding: '12px',
          background: 'rgba(74, 222, 128, 0.1)',
          border: '1px solid rgba(74, 222, 128, 0.3)',
          borderRadius: '6px',
          fontSize: '13px',
          color: '#4ade80',
        }}
      >
        ✓ <strong>Predictable behavior:</strong> Help text is inline via{' '}
        <code style={{ background: 'rgba(74,222,128,0.15)', border: 'none', color: '#4ade80' }}>
          aria-describedby
        </code>
        . Screen readers announce it on focus — no dialogs, no stolen focus.
      </div>
    </div>
  )
}

// Bad example: Help dialog that opens on focus — steals keyboard focus
function BadExample() {
  const [dialogField, setDialogField] = useState(null)
  const closeRef = useRef(null)

  const fieldHelp = {
    name: {
      title: 'Full Name Help',
      text: 'Enter your full legal name as it appears on your ID. This field is required for identity verification.',
    },
    email: {
      title: 'Email Help',
      text: 'Enter a valid email address. We will send a confirmation link to this address.',
    },
    phone: {
      title: 'Phone Help',
      text: 'Enter your phone number including area code. International format is accepted.',
    },
  }

  const handleFocus = (field) => {
    setDialogField(field)
    // Simulate the dialog stealing focus after a brief moment
    setTimeout(() => {
      if (closeRef.current) closeRef.current.focus()
    }, 100)
  }

  const closeDialog = () => {
    setDialogField(null)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeDialog()
  }

  const inputStyle = {
    width: '100%',
    padding: '10px',
    background: 'var(--color-surface)',
    border: '2px solid var(--color-input-border)',
    borderRadius: '6px',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
  }

  return (
    <div
      style={{
        background: 'var(--color-surface-raised)',
        border: '2px solid var(--color-bad-border)',
        borderRadius: '8px',
        padding: '20px',
        position: 'relative',
        minHeight: '320px',
      }}
      role="presentation"
    >
      <p
        style={{
          fontSize: '12px',
          color: 'var(--color-text-muted)',
          marginBottom: '16px',
          lineHeight: '1.5',
        }}
      >
        Try tabbing through these fields. A help dialog steals focus each time.
      </p>

      <form>
        <div style={{ marginBottom: '16px' }}>
          <label
            htmlFor="bad-name"
            style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--color-text)',
            }}
          >
            Full Name
          </label>
          <input
            id="bad-name"
            type="text"
            placeholder="Enter full name"
            onFocus={() => handleFocus('name')}
            className="onfocus-input"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label
            htmlFor="bad-email"
            style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--color-text)',
            }}
          >
            Email
          </label>
          <input
            id="bad-email"
            type="email"
            placeholder="Enter email"
            onFocus={() => handleFocus('email')}
            className="onfocus-input"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label
            htmlFor="bad-phone"
            style={{
              display: 'block',
              marginBottom: '6px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--color-text)',
            }}
          >
            Phone
          </label>
          <input
            id="bad-phone"
            type="tel"
            placeholder="Enter phone number"
            onFocus={() => handleFocus('phone')}
            className="onfocus-input"
            style={inputStyle}
          />
        </div>
      </form>

      {/* Help dialog that appears on focus and steals keyboard focus */}
      {dialogField && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'var(--color-surface)',
            border: '2px solid #ef4444',
            borderRadius: '10px',
            padding: '20px',
            width: '85%',
            maxWidth: '300px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            zIndex: 10,
          }}
          role="dialog"
          aria-labelledby="help-dialog-title"
          onKeyDown={handleKeyDown}
        >
          <div
            id="help-dialog-title"
            style={{
              fontWeight: '700',
              fontSize: '15px',
              color: '#f87171',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span aria-hidden="true">?</span>
            {fieldHelp[dialogField].title}
          </div>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--color-text-muted)',
              lineHeight: '1.6',
              marginBottom: '16px',
            }}
          >
            {fieldHelp[dialogField].text}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={closeDialog}
            className="onfocus-btn"
            style={{
              padding: '8px 16px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: '6px',
              color: '#f87171',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              width: '100%',
            }}
          >
            Close help
          </button>
        </div>
      )}

      <div
        style={{
          marginTop: '8px',
          padding: '12px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '6px',
          fontSize: '13px',
          color: '#f87171',
        }}
      >
        ✕ <strong>Focus triggers a dialog:</strong> Every time a field receives focus,
        a help dialog opens and steals keyboard focus. A keyboard user can never
        reach the input — they are trapped closing dialogs.
      </div>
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
  <label for="name">Full Name</label>
  <input id="name" type="text"
    aria-describedby="name-help" />
  <p id="name-help">
    Enter your full legal name as on your ID.
  </p>
</form>

<!-- Help text is always visible via aria-describedby.
     No dialogs, no focus traps. -->`

  const badCode = `<input id="name" type="text"
  onfocus="openHelpDialog('name')" />

<script>
function openHelpDialog(field) {
  // Opens a dialog EVERY time the field
  // receives focus — stealing keyboard focus
  // away from the input the user was trying
  // to reach.
  dialog.showModal();
}
</script>`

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
        relatedCriteria={[
          {
            criterion: '3.2.2',
            path: '/understandable/on-input',
            label: 'On Input',
            reason: 'Both address context changes',
          },
        ]}
      />
    </>
  )
}
