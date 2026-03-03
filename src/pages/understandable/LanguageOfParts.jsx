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
          className="langparts-btn"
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

// Good example: Multilingual content with lang attributes
function GoodExample() {
  return (
    <>
      <style>{`
        .langparts-btn:focus-visible {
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
              marginBottom: '16px',
              color: '#cbd5e1',
              overflow: 'auto',
              maxHeight: '120px',
            }}
          >
            &lt;p&gt;An Estonian friend greeted me: &lt;span{' '}
            <span style={{ color: '#4ade80' }}>lang="et"</span>&gt;"Kas sa räägid inglise
            keelt?"&lt;/span&gt;&lt;/p&gt;
          </div>
          <p style={{ color: 'var(--color-text)', lineHeight: '1.8', marginBottom: '16px' }}>
            An Estonian friend greeted me:{' '}
            <span style={{ fontStyle: 'italic', color: '#a78bfa' }} lang="et">
              "Kas sa räägid inglise keelt?"
            </span>
          </p>
          <p style={{ color: 'var(--color-text)', lineHeight: '1.8', fontSize: '13px' }}>
            <strong>Translation:</strong> "Do you speak English?"
          </p>
        </div>

        <AudioDemo
          src="/audio/lang-parts-good.mp3"
          label="Switches to Estonian voice"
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
          ✓ The span with lang="et" signals the screen reader to switch to Estonian
          pronunciation. Users hear the Estonian phrase with correct pronunciation and
          emphasis, making the content clear.
        </p>
      </div>
    </>
  )
}

// Bad example: Same content without lang attributes
function BadExample() {
  return (
    <>
      <style>{`
        .langparts-btn:focus-visible {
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
              marginBottom: '16px',
              color: '#cbd5e1',
              overflow: 'auto',
              maxHeight: '120px',
            }}
          >
            &lt;p&gt;An Estonian friend greeted me: &lt;span&gt;"Kas sa räägid inglise
            keelt?"&lt;/span&gt;&lt;/p&gt;
          </div>
          <p style={{ color: 'var(--color-text)', lineHeight: '1.8', marginBottom: '16px' }}>
            An Estonian friend greeted me:{' '}
            <span style={{ fontStyle: 'italic', color: '#a78bfa' }}>
              "Kas sa räägid inglise keelt?"
            </span>
          </p>
          <p style={{ color: 'var(--color-text)', lineHeight: '1.8', fontSize: '13px' }}>
            <strong>Translation:</strong> "Do you speak English?"
          </p>
        </div>

        <AudioDemo
          src="/audio/lang-parts-bad.mp3"
          label="English voice throughout"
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
          × Without the lang attribute, the screen reader applies English pronunciation
          rules to Estonian text. The result is incomprehensible mispronunciations that
          destroy the meaning and context of the foreign language passage.
        </p>
      </div>
    </>
  )
}

export default function LanguageOfParts() {
  const description =
    'When a web page contains text in a different language, that text must be wrapped in an element with the appropriate lang attribute (e.g., lang="et" for Estonian). Without this, screen readers apply the wrong pronunciation rules, making foreign language content incomprehensible.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Multilingual content is everywhere: academic papers cite sources in multiple
        languages, travel websites feature quotes in local languages, legal documents
        reference international agreements, product pages show customer testimonials in
        different languages. When these language switches aren't marked up, screen
        readers butcher the pronunciation, destroying meaning and context.
      </p>

      <p style={{ marginBottom: '16px' }}>
        Imagine a screen reader user reading a travel article about Paris. The page is
        in English, but includes a famous French quote. Without the <code>lang="fr"</code>{' '}
        attribute, the screen reader applies English pronunciation rules to French words.
        "Merci" becomes "mer-see" instead of "mare-see," and nasal vowels are
        completely lost. The user hears garbled sounds instead of the elegant phrase.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Why This Matters for Comprehension
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Mispronounced foreign words can completely change meaning or make sentences
        unintelligible. Consider this sentence: "I visited the town of 'Łódź' in Poland."
        Without the <code>lang="pl"</code> attribute on "Łódź," an English screen reader
        cannot pronounce the Polish letter "Ł" correctly. The user hears a breakdown
        sound or a mishandled character instead of a proper place name.
      </p>

      <p style={{ marginBottom: '16px' }}>
        In academic contexts, this is particularly serious. A student reading a paper
        about Vietnamese linguistics needs to hear Vietnamese words pronounced correctly
        to understand the linguistic concepts being discussed. English pronunciation
        rules applied to Vietnamese tones would make the entire discussion confusing.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Common Use Cases
      </h3>
      <ul
        style={{
          marginBottom: '16px',
          marginLeft: '20px',
          listStyle: 'disc',
        }}
      >
        <li style={{ marginBottom: '8px' }}>
          <strong>Foreign language quotes:</strong> Proper attribution and tone matter.
          Mark with appropriate lang code.
        </li>
        <li style={{ marginBottom: '8px' }}>
          <strong>Proper names:</strong> City names, personal names, brand names in
          other languages need correct pronunciation. Mark <code>lang="ja"</code> for
          Japanese names, etc.
        </li>
        <li style={{ marginBottom: '8px' }}>
          <strong>Technical terms from other languages:</strong> Many fields use
          terminology from other languages (e.g., "gestalt" in English psychology). Mark
          these appropriately.
        </li>
        <li style={{ marginBottom: '8px' }}>
          <strong>Code snippets in documentation:</strong> Comments or strings in code
          that are in non-English languages should be marked.
        </li>
        <li>
          <strong>Multilingual URLs or email addresses:</strong> If you spell out an
          internationalized domain name or email, mark the parts appropriately.
        </li>
      </ul>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Implementation Guide
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Use ISO 639-1 language codes (2-letter) or ISO 639-1 with region codes
        (e.g., "en-US", "pt-BR"). Wrap the foreign-language content in a span, em, or
        other inline element with the lang attribute:
      </p>

      <div
        style={{
          background: 'var(--color-surface-raised)',
          border: '1px solid var(--color-border)',
          borderRadius: '6px',
          padding: '12px',
          fontSize: '12px',
          fontFamily: 'var(--font-mono)',
          marginBottom: '16px',
          overflow: 'auto',
        }}
      >
        <code style={{ background: 'none', padding: 0, border: 'none' }}>
          &lt;p&gt;As the Japanese proverb says,{' '}
          <span style={{ color: '#4ade80' }}>&lt;span lang="ja"&gt;</span>
          "Nana korobi ya oki"<span style={{ color: '#4ade80' }}>&lt;/span&gt;</span>,
          which means "Fall seven times, stand up eight."&lt;/p&gt;
        </code>
      </div>

      <p style={{ marginBottom: '16px' }}>
        This tells screen readers to switch to Japanese pronunciation for that phrase,
        then back to English for the explanation. The result is natural, intelligible
        content that properly honors the source language.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Relationship to 3.1.1 (Language of Page)
      </h3>
      <p>
        Criterion 3.1.1 requires the <code>lang</code> attribute on the <code>html</code>{' '}
        element to declare the page's primary language. Criterion 3.1.2 extends this:
        when you switch languages mid-page, you must mark those changes. Together, they
        ensure screen readers always know which pronunciation rules to apply, creating
        an accessible experience for all users regardless of their language
        configuration.
      </p>
    </div>
  )

  const techniques = [
    {
      id: 'H58',
      description:
        'Using language attributes to identify changes in the human language — the core technique for marking inline language changes.',
    },
    {
      id: 'H57',
      description:
        'Using the language attribute on the HTML element — related to establishing primary language context.',
    },
    {
      id: 'PDF19',
      description:
        'Specifying the language for a portion of text in PDF documents (if applicable).',
    },
  ]

  const goodCode = `<p>
  An Estonian friend greeted me:
  <span lang="et">
    "Kas sa räägid inglise keelt?"
  </span>
</p>`

  const badCode = `<p>
  An Estonian friend greeted me:
  <span>
    "Kas sa räägid inglise keelt?"
  </span>
</p>`

  return (
    <ExamplePair
      criterion="3.1.2"
        testing="partial"
      level="AA"
      title="Language of Parts"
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
