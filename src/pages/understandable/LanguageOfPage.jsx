import { useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Screen reader simulation component
function ScreenReaderSimulation({ content, language, isCorrect }) {
  const styles = {
    container: {
      background: '#0a0e1a',
      border: '2px solid #2a3441',
      borderRadius: '8px',
      padding: '16px',
      marginTop: '12px',
      fontFamily: 'var(--font-mono)',
      fontSize: '13px',
      lineHeight: '1.6',
      color: isCorrect ? '#4ade80' : '#f87171',
      position: 'relative',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      color: '#94a3b8',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '8px',
      fontWeight: '600',
    },
    dot: {
      display: 'inline-block',
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: isCorrect ? '#4ade80' : '#f87171',
      marginRight: '6px',
      marginBottom: '2px',
    },
    text: {
      wordBreak: 'break-word',
    },
  }

  return (
    <div style={styles.container}>
      <span style={styles.label}>
        <span style={styles.dot} />
        {language} Screen Reader Output
      </span>
      <div style={styles.text}>{content}</div>
    </div>
  )
}

// Good example: HTML with lang="en"
function GoodExample() {
  const [showHTML, setShowHTML] = useState(false)

  return (
    <div>
      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-good-border)',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            background: '#1a1f2e',
            border: '1px solid #2a3441',
            borderRadius: '6px',
            padding: '14px',
            fontSize: '13px',
            fontFamily: 'var(--font-mono)',
            marginBottom: '12px',
            color: '#cbd5e1',
          }}
        >
          &lt;html <span style={{ color: '#4ade80' }}>lang="en"</span>&gt;
        </div>
        <p style={{ color: 'var(--color-text)', lineHeight: '1.8' }}>
          The quick brown fox jumps over the lazy dog. This is a complete English
          sentence with all 26 letters of the alphabet. A screen reader configured
          for any language will automatically switch to English pronunciation for this
          content.
        </p>
      </div>

      <ScreenReaderSimulation
        content="[English pronunciation] The quick brown fox jumps over the lazy dog. This is a complete English sentence with all twenty-six letters of the alphabet."
        language="French"
        isCorrect={true}
      />

      <p
        style={{
          fontSize: '12px',
          color: '#94a3b8',
          marginTop: '12px',
          lineHeight: '1.6',
        }}
      >
        ✓ The HTML lang attribute tells the screen reader to use English pronunciation rules,
        regardless of the user's system language. This is why it's important even for
        English-only pages.
      </p>
    </div>
  )
}

// Bad example: HTML without lang attribute
function BadExample() {
  return (
    <div role="presentation">
      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '2px solid var(--color-bad-border)',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            background: '#1a1f2e',
            border: '1px solid #2a3441',
            borderRadius: '6px',
            padding: '14px',
            fontSize: '13px',
            fontFamily: 'var(--font-mono)',
            marginBottom: '12px',
            color: '#cbd5e1',
          }}
        >
          &lt;html&gt;
        </div>
        <p style={{ color: 'var(--color-text)', lineHeight: '1.8' }}>
          The quick brown fox jumps over the lazy dog. This is a complete English
          sentence with all 26 letters of the alphabet. A screen reader configured
          for French will apply French pronunciation rules.
        </p>
      </div>

      <ScreenReaderSimulation
        content="[French pronunciation] Ze kveek bru-own fox joomps ov-air ze la-zee dog. Zis is un com-plete English sen-tence..."
        language="French"
        isCorrect={false}
      />

      <p
        style={{
          fontSize: '12px',
          color: '#f87171',
          marginTop: '12px',
          lineHeight: '1.6',
        }}
      >
        × Without the lang attribute, screen readers default to the user's system
        language. A French user's screen reader applies French pronunciation rules to
        English text, making it unintelligible. This is a critical accessibility failure.
      </p>
    </div>
  )
}

export default function LanguageOfPage() {
  const description =
    'The language of a web page must be explicitly declared using the lang attribute on the html element. Without it, screen readers default to the user\'s system language, producing garbled output and severely impacting comprehension for users with visual disabilities.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Screen readers rely on language declarations to apply correct pronunciation
        rules. When a French screen reader encounters English text without a lang
        attribute, it applies French phonetic rules to English words, producing
        unintelligible output. For example, "the" might be pronounced "zuh" instead of
        "thee," and consonant clusters are handled completely differently.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This isn't a minor inconvenience—it makes content completely unusable for
        millions of screen reader users worldwide. A blind person using a French screen
        reader cannot understand an English page without the lang attribute, even if
        every other accessibility feature is perfectly implemented.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Consider a student with blindness trying to access online course materials from
        an international university. If the HTML lang attribute is missing, their screen
        reader (configured for their native language) cannot properly read the English
        course content. This is a barrier to education.
      </p>

      <p style={{ marginBottom: '16px' }}>
        Similarly, an employee using a screen reader in a non-English country cannot
        access company documentation without proper lang declarations. This creates
        employment barriers and violates accessibility laws like WCAG 2.2 Level A.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Implementation is Simple
      </h3>
      <p style={{ marginBottom: '16px' }}>
        The fix is straightforward: add <code>lang="en"</code> (or the appropriate
        language code) to the opening <code>&lt;html&gt;</code> tag. This is a
        one-second change that removes a massive accessibility barrier. ISO 639-1
        language codes are well-documented and easy to look up (e.g., "fr" for French,
        "es" for Spanish, "de" for German).
      </p>

      <p style={{ marginBottom: '16px' }}>
        Even better: use the full locale code like <code>lang="en-US"</code> or{' '}
        <code>lang="en-GB"</code> for regional variations. This allows screen readers to
        match regional accents and vocabulary preferences when available.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Scope and Frequency
      </h3>
      <p>
        This criterion applies to <strong>every single web page ever created</strong>.
        It's not optional, contextual, or situational. If your page is in HTML (and it
        should be), it needs the lang attribute. This is one of the most fundamental
        accessibility requirements, which is why it's a Level A criterion.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'H57',
      description:
        'Using the language attribute on the HTML element — the definitive technique for declaring page language.',
    },
    {
      id: 'PDF19',
      description:
        'Specifying the language for a portion of text in PDF documents (when applicable).',
    },
  ]

  const goodCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Accessible Page</title>
</head>
<body>
  <p>The quick brown fox jumps over the lazy dog.</p>
</body>
</html>`

  const badCode = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Inaccessible Page</title>
</head>
<body>
  <p>The quick brown fox jumps over the lazy dog.</p>
</body>
</html>`

  return (
    <ExamplePair
      criterion="3.1.1"
        testing="auto"
      level="A"
      title="Language of Page"
      principle="Understandable"
      description={description}
      goodExample={<GoodExample />}
      badExample={<BadExample />}
      goodCode={goodCode}
      badCode={badCode}
      whyItMatters={whyItMatters}
      techniques={techniques}
    />
  )
}
