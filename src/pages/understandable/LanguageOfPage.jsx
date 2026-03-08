import { useState, useEffect, useRef } from 'react'
import ExamplePair from '../../components/ExamplePair'

function SpeakButton({ text, lang, voiceLabel }) {
  const [speaking, setSpeaking] = useState(false)
  const [ready, setReady] = useState(false)
  const resumeTimer = useRef(null)

  useEffect(() => {
    const check = () => {
      if (window.speechSynthesis.getVoices().length > 0) setReady(true)
    }
    check()
    window.speechSynthesis.addEventListener('voiceschanged', check)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', check)
      window.speechSynthesis.cancel()
      clearInterval(resumeTimer.current)
    }
  }, [])

  const handleSpeak = () => {
    const synth = window.speechSynthesis
    synth.cancel()
    clearInterval(resumeTimer.current)

    const voices = synth.getVoices()
    const voice = voices.find((v) => v.lang.startsWith(lang))

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.9
    if (voice) utterance.voice = voice
    utterance.onend = () => {
      setSpeaking(false)
      clearInterval(resumeTimer.current)
    }
    utterance.onerror = () => {
      setSpeaking(false)
      clearInterval(resumeTimer.current)
    }

    setSpeaking(true)
    synth.speak(utterance)

    // Chrome bug workaround: it pauses after ~15s, so keep resuming
    resumeTimer.current = setInterval(() => {
      if (!synth.speaking) {
        clearInterval(resumeTimer.current)
        setSpeaking(false)
      } else {
        synth.pause()
        synth.resume()
      }
    }, 5000)
  }

  const handleStop = () => {
    window.speechSynthesis.cancel()
    clearInterval(resumeTimer.current)
    setSpeaking(false)
  }

  return (
    <button
      className="langpage-btn"
      onClick={speaking ? handleStop : handleSpeak}
      disabled={!ready}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        background: speaking ? '#555' : '#2d2d3f',
        color: '#e0e0e0',
        border: '1px solid #444',
        borderRadius: '6px',
        cursor: ready ? 'pointer' : 'not-allowed',
        opacity: ready ? 1 : 0.5,
        fontSize: '0.8rem',
        fontFamily: 'var(--font-sans)',
      }}
      aria-label={speaking ? 'Stop audio demo' : `Play ${voiceLabel} pronunciation demo`}
    >
      {speaking ? '⏹ Stop' : '▶ Listen'}
      <span style={{ color: '#a3a3a3', fontSize: '0.7rem' }}>({voiceLabel})</span>
    </button>
  )
}

// Shared demo component with hasLangAttr toggle
function LanguagePageDemo({ hasLangAttr }) {
  const sampleText =
    'The quick brown fox jumps over the lazy dog. This is a complete English sentence with all 26 letters of the alphabet.'

  const borderColor = hasLangAttr ? 'var(--color-good-border)' : 'var(--color-bad-border)'
  const bgColor = hasLangAttr ? 'var(--color-good-bg)' : 'var(--color-bad-bg)'
  const badgeColor = hasLangAttr ? '#0f7b3f' : '#b71c1c'

  return (
    <>
      <style>{`
        .langpage-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <div>
        {/* Code preview */}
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
          {hasLangAttr ? (
            <>
              &lt;html <span style={{ color: '#4ade80' }}>lang="en"</span>&gt;
            </>
          ) : (
            <>&lt;html&gt;</>
          )}
        </div>

        {/* English text block */}
        <div
          style={{
            background: bgColor,
            border: `1px solid ${borderColor}`,
            borderRadius: '6px',
            padding: '14px 18px',
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: 'var(--color-text)',
          }}
        >
          <p style={{ margin: 0 }}>{sampleText}</p>
        </div>

        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            marginTop: '10px',
            padding: '3px 10px',
            background: badgeColor,
            color: '#fff',
            borderRadius: '12px',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          {hasLangAttr ? 'lang="en"' : 'no lang attr'}
        </div>

        {/* Screen reader audio section */}
        <div
          style={{
            marginTop: '16px',
            padding: '12px 16px',
            background: '#1e1e2e',
            borderRadius: '6px',
          }}
        >
          <div
            style={{
              color: '#a3a3a3',
              marginBottom: '8px',
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Listen to screen reader
          </div>
          <SpeakButton
            text={sampleText}
            lang={hasLangAttr ? 'en-US' : 'fr-FR'}
            voiceLabel={hasLangAttr ? 'English voice' : 'French voice reading English'}
          />
        </div>
      </div>
    </>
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
      goodExample={<LanguagePageDemo hasLangAttr />}
      badExample={<LanguagePageDemo hasLangAttr={false} />}
      goodCode={goodCode}
      badCode={badCode}
      whyItMatters={whyItMatters}
      techniques={techniques}
      relatedCriteria={[
        {
          criterion: '3.1.2',
          path: '/understandable/language-of-parts',
          label: 'Language of Parts',
          reason: 'Part-level language marking',
        },
      ]}
    />
  )
}
