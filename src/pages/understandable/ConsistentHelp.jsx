import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Icons
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  )
}

function FaqIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

// Help bar component — renders a row of help links
function HelpBar({ items, color }) {
  const borderColor = color === 'good' ? 'var(--color-good-border)' : 'var(--color-bad-border)'

  return (
    <div
      style={{
        display: 'flex',
        gap: '4px',
        padding: '10px 14px',
        background: '#0f1520',
        borderTop: `1px solid ${borderColor}`,
        flexWrap: 'wrap',
      }}
    >
      {items.map((item, i) => (
        <span
          key={i}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 10px',
            fontSize: '11px',
            color: '#94a3b8',
            background: '#1a2332',
            borderRadius: '4px',
            border: '1px solid #2a3441',
            whiteSpace: 'nowrap',
          }}
        >
          {item.icon}
          {item.label}
        </span>
      ))}
    </div>
  )
}

// Simulated page with content + help bar
function SimPage({ title, text, helpItems, color }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '16px', flex: 1 }}>
        <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text)', marginBottom: '6px' }}>
          {title}
        </h4>
        <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.5', margin: 0 }}>
          {text}
        </p>
      </div>
      <HelpBar items={helpItems} color={color} />
    </div>
  )
}

// Consistent order across all pages
const goodHelpItems = [
  { icon: <PhoneIcon />, label: '1-800-555-0199' },
  { icon: <EmailIcon />, label: 'support@example.com' },
  { icon: <ChatIcon />, label: 'Live Chat' },
  { icon: <FaqIcon />, label: 'FAQ' },
]

// Good example: Help mechanisms in the same order on every page
function GoodExample() {
  const [activePage, setActivePage] = useState('home')

  const pages = {
    home: { title: 'Home', text: 'Welcome to our service. Browse products, manage your account, or get help below.' },
    products: { title: 'Products', text: 'View our full product catalog. Need assistance choosing? Help is below.' },
    account: { title: 'My Account', text: 'Manage your profile and billing details. Support options are below.' },
  }

  const borderColor = 'var(--color-good-border)'

  return (
    <div
      style={{
        background: 'var(--color-surface-raised)',
        border: `2px solid ${borderColor}`,
        borderRadius: '8px',
        overflow: 'hidden',
      }}
    >
      {/* Page tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)' }}>
        {Object.entries(pages).map(([id, page]) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className="consistenthelp-btn"
            style={{
              flex: 1,
              padding: '8px',
              fontSize: '12px',
              fontWeight: activePage === id ? '700' : '400',
              fontFamily: 'var(--font-sans)',
              color: activePage === id ? 'var(--color-text)' : 'var(--color-text-muted)',
              background: activePage === id ? 'var(--color-surface)' : 'transparent',
              border: 'none',
              borderBottom: activePage === id ? '2px solid var(--color-primary)' : '2px solid transparent',
              cursor: 'pointer',
            }}
          >
            {page.title}
          </button>
        ))}
      </div>

      {/* Page content + help bar */}
      <SimPage
        title={pages[activePage].title}
        text={pages[activePage].text}
        helpItems={goodHelpItems}
        color="good"
      />

      <div
        style={{
          padding: '10px 14px',
          background: 'rgba(74, 222, 128, 0.08)',
          borderTop: '1px solid rgba(74, 222, 128, 0.2)',
          fontSize: '12px',
          color: '#4ade80',
          lineHeight: '1.5',
        }}
      >
        ✓ Switch pages — Phone, Email, Chat, FAQ always appear in the same order.
      </div>
    </div>
  )
}

// Bad example: Help mechanisms in a different order on each page
function BadExample() {
  const [activePage, setActivePage] = useState('home')

  const pages = {
    home: {
      title: 'Home',
      text: 'Welcome to our service. Browse products, manage your account, or get help below.',
      helpItems: [
        { icon: <PhoneIcon />, label: '1-800-555-0199' },
        { icon: <EmailIcon />, label: 'support@example.com' },
        { icon: <ChatIcon />, label: 'Live Chat' },
        { icon: <FaqIcon />, label: 'FAQ' },
      ],
    },
    products: {
      title: 'Products',
      text: 'View our full product catalog. Need assistance choosing? Help is below.',
      helpItems: [
        { icon: <FaqIcon />, label: 'FAQ' },
        { icon: <ChatIcon />, label: 'Live Chat' },
        { icon: <PhoneIcon />, label: '1-800-555-0199' },
      ],
    },
    account: {
      title: 'My Account',
      text: 'Manage your profile and billing details. Support options are below.',
      helpItems: [
        { icon: <EmailIcon />, label: 'help@example.com' },
        { icon: <FaqIcon />, label: 'Help Center' },
        { icon: <PhoneIcon />, label: '1-800-555-0199' },
        { icon: <ChatIcon />, label: 'Chat' },
      ],
    },
  }

  const borderColor = 'var(--color-bad-border)'

  return (
    <div
      style={{
        background: 'var(--color-surface-raised)',
        border: `2px solid ${borderColor}`,
        borderRadius: '8px',
        overflow: 'hidden',
      }}
    >
      {/* Page tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)' }}>
        {Object.entries(pages).map(([id, page]) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className="consistenthelp-btn"
            style={{
              flex: 1,
              padding: '8px',
              fontSize: '12px',
              fontWeight: activePage === id ? '700' : '400',
              fontFamily: 'var(--font-sans)',
              color: activePage === id ? 'var(--color-text)' : 'var(--color-text-muted)',
              background: activePage === id ? 'var(--color-surface)' : 'transparent',
              border: 'none',
              borderBottom: activePage === id ? '2px solid #f87171' : '2px solid transparent',
              cursor: 'pointer',
            }}
          >
            {page.title}
          </button>
        ))}
      </div>

      {/* Page content + help bar */}
      <SimPage
        title={pages[activePage].title}
        text={pages[activePage].text}
        helpItems={pages[activePage].helpItems}
        color="bad"
      />

      <div
        style={{
          padding: '10px 14px',
          background: 'rgba(239, 68, 68, 0.08)',
          borderTop: '1px solid rgba(239, 68, 68, 0.2)',
          fontSize: '12px',
          color: '#f87171',
          lineHeight: '1.5',
        }}
      >
        ✕ Switch pages — help items shuffle order, change labels, and some disappear.
        Users can't rely on muscle memory to find the option they need.
      </div>
    </div>
  )
}

export default function ConsistentHelp() {
  const description =
    'If a set of pages includes help mechanisms (contact info, chat, FAQ), those mechanisms must appear in the same relative order on each page. The criterion doesn\'t require sites to provide help — but if help exists, its order must be predictable.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Help and support features are used by people who are already struggling.
        They're confused, frustrated, or stuck. The last thing they need is to hunt
        for the help option they remember seeing on the previous page. Consistent
        ordering lets users build reliable expectations: "Phone is first, then email,
        then chat."
      </p>

      <p style={{ marginBottom: '16px' }}>
        For users with cognitive disabilities, this consistency is critical. They may
        have developed a strategy — "When I need help, I look for the second item in
        the help bar, that's email." If the order shuffles, their learned strategy
        breaks down and they must re-scan the entire help section.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        What "Relative Order" Means
      </h3>
      <p style={{ marginBottom: '16px' }}>
        The criterion uses the term "relative order" — this means the sequence of help
        mechanisms in the DOM, not their absolute visual position. A help bar in the
        footer that lists Phone → Email → Chat must maintain that order on every page.
        The bar itself might be visually repositioned by responsive design, but the
        internal order of its items must stay the same.
      </p>

      <p style={{ marginBottom: '16px' }}>
        It's also fine for individual items to be absent on some pages. If the FAQ link
        isn't relevant on the checkout page, it can be omitted — as long as the remaining
        items (Phone, Email, Chat) keep their relative order intact.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Four Types of Help Mechanisms
      </h3>
      <p style={{ marginBottom: '16px' }}>
        WCAG 3.2.6 specifically identifies four categories of help that the criterion
        applies to:
      </p>
      <ul style={{ marginBottom: '16px', paddingLeft: '20px', color: 'var(--color-text)' }}>
        <li style={{ marginBottom: '6px' }}>
          <strong>Human contact details</strong> — phone numbers, email addresses, office hours
        </li>
        <li style={{ marginBottom: '6px' }}>
          <strong>Human contact mechanisms</strong> — live chat, video call, messaging
        </li>
        <li style={{ marginBottom: '6px' }}>
          <strong>Self-help options</strong> — FAQ, knowledge base, help documentation
        </li>
        <li>
          <strong>Automated contact mechanisms</strong> — chatbots, AI support
        </li>
      </ul>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        The Bad Example Has Three Problems
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Look at the bad example above and switch between pages. The help bar violates
        this criterion in three ways: the order of items shuffles (FAQ jumps to front
        on Products), labels change between pages ("Live Chat" vs "Chat", "FAQ" vs "Help
        Center"), and some items disappear without the others maintaining relative order.
        Each of these forces the user to re-learn the help section on every page.
      </p>

      <p>
        The fix is straightforward: define your help mechanisms once in a shared layout
        component and render them in the same order on every page.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'G220',
      description:
        'Providing a mechanism to access help that is in the same relative order on each page.',
    },
    {
      id: 'G71',
      description:
        'Providing a help link on every web page — ensures help is discoverable regardless of where the user is.',
    },
    {
      id: 'G193',
      description:
        'Providing help by an assistant in the web page — e.g., a chatbot or virtual assistant as one of the help mechanisms.',
    },
  ]

  const goodCode = `<!-- Shared footer on every page -->
<footer>
  <nav aria-label="Help">
    <a href="tel:+18005550199">Phone</a>
    <a href="mailto:support@example.com">Email</a>
    <button>Live Chat</button>
    <a href="/faq">FAQ</a>
  </nav>
</footer>

<!-- Same order on every page.
     Items can be omitted, but never reordered. -->`

  const badCode = `<!-- Home page footer -->
<footer>
  <a href="tel:...">Phone</a>
  <a href="mailto:...">Email</a>
  <button>Live Chat</button>
  <a href="/faq">FAQ</a>
</footer>

<!-- Products page footer — different order! -->
<footer>
  <a href="/faq">FAQ</a>
  <button>Live Chat</button>
  <a href="tel:...">Phone</a>
  <!-- Email missing entirely -->
</footer>`

  return (
    <>
      <style>{`
        .consistenthelp-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <ExamplePair
        criterion="3.2.6"
        testing="manual"
        level="A"
        title="Consistent Help"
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
            criterion: '3.2.3',
            path: '/understandable/consistent-navigation',
            label: 'Consistent Navigation',
            reason: 'Component order consistency',
          },
          {
            criterion: '3.2.4',
            path: '/understandable/consistent-identification',
            label: 'Consistent Identification',
            reason: 'Component naming consistency',
          },
        ]}
      />
    </>
  )
}
