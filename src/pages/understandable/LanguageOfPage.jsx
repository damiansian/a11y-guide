import { useRef, useState } from 'react'
import ExamplePair from '../../components/ExamplePair'

// Reusable audio player for screen reader demos
function AudioDemo({ src, label, isCorrect }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      audio.currentTime = 0
      setPlaying(false)
    } else {
      audio.play()
      setPlaying(true)
    }
  }

  const handleEnded = () => setPlaying(false)

  const accent = isCorrect
    ? { color: '#4ade80', border: 'rgba(74,222,128,0.4)', bg: 'rgba(74,222,128,0.15)' }
    : { color: '#f87171', border: 'rgba(248,113,113,0.4)', bg: 'rgba(248,113,113,0.15)' }

  return (
    <div
      style={{
        background: '#0a0e1a',
        border: '2px solid #2a3441',
        borderRadius: '8px',
        padding: '16px',
        marginTop: '12px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            color: '#94a3b8',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: accent.color,
            }}
          />
          Listen to screen reader
        </span>
        <button
          className="langpage-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            background: playing ? accent.bg : 'transparent',
            border: `1px solid ${accent.border}`,
            borderRadius: '4px',
            color: accent.color,
            fontSize: '12px',
            fontFamily: 'var(--font-sans)',
            fontWeight: '600',
            cursor: 'pointer',
          }}
          onClick={toggle}
          aria-label={playing ? 'Stop audio demo' : `Play ${label} pronunciation demo`}
        >
          {playing ? '■ Stop' : '▶ Listen'}
          <span style={{ fontSize: '11px', fontWeight: '400', color: '#94a3b8' }}>
            ({label})
          </span>
        </button>
      </div>
      <audio ref={audioRef} src={src} preload="metadata" onEnded={handleEnded} />
    </div>
  )
}

// Good example: HTML with lang="en"
function GoodExample() {
  const sampleText =
    'The quick brown fox jumps over the lazy dog. This is a complete English sentence with all 26 letters of the alphabet.'

  return (
    <>
      <style>{`
        .langpage-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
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
            {sampleText} A screen reader configured for any language will
            automatically switch to English pronunciation for this content.
          </p>
        </div>

        <AudioDemo
          src="/audio/lang-page-good.mp3"
          label="English voice"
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
          ✓ The HTML lang attribute tells the screen reader to use English
          pronunciation rules, regardless of the user's system language. Press
          "Listen" to hear correct English pronunciation.
        </p>
      </div>
    </>
  )
}

// Bad example: HTML without lang attribute
function BadExample() {
  const sampleText =
    'The quick brown fox jumps over the lazy dog. This is a complete English sentence with all 26 letters of the alphabet.'

  return (
    <>
      <style>{`
        .langpage-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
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
            {sampleText} A screen reader configured for French will apply French
            pronunciation rules to this English text.
          </p>
        </div>

        <AudioDemo
          src="/audio/lang-page-bad.mp3"
          label="French voice reading English"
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
          × Without the lang attribute, screen readers default to the user's
          system language. Press "Listen" to hear how a French voice mangles
          English text — this is what a French-speaking screen reader user would
          hear.
        </p>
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
      goodExample={<GoodExample />}
      badExample={<BadExample />}
      goodCode={goodCode}
      badCode={badCode}
      whyItMatters={whyItMatters}
      techniques={techniques}
    />
  )
}
