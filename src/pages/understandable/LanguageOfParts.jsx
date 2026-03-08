import { useState, useEffect, useRef } from 'react'
import ExamplePair from '../../components/ExamplePair'

function SpeakButton({ text, lang }) {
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
      className="langparts-btn"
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
      aria-label={
        speaking
          ? 'Stop audio demo'
          : `Play ${lang === 'es' ? 'Spanish' : 'English'} pronunciation demo`
      }
    >
      {speaking ? '⏹ Stop' : '▶ Listen'}
      <span style={{ color: '#a3a3a3', fontSize: '0.7rem' }}>
        ({lang === 'es' ? 'Spanish voice' : 'English voice'})
      </span>
    </button>
  )
}

// Shared demo component — matches Rutgers version structure
function LanguagePartsDemo({ hasLangAttr }) {
  const spanishText =
    'Bienvenidos a nuestro sitio web. Estamos muy contentos de que estés aquí. Nuestro objetivo es ofrecer información clara y accesible para todos los visitantes. Si necesitas ayuda, no dudes en contactarnos.'

  const borderColor = hasLangAttr ? 'var(--color-good-border)' : 'var(--color-bad-border)'
  const bgColor = hasLangAttr ? 'var(--color-good-bg)' : 'var(--color-bad-bg)'
  const badgeColor = hasLangAttr ? '#0f7b3f' : '#b71c1c'

  return (
    <>
      <style>{`
        .langparts-btn:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>
      <div>
        {/* Spanish text block */}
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
          {hasLangAttr ? (
            <p lang="es" style={{ margin: 0 }}>{spanishText}</p>
          ) : (
            <p style={{ margin: 0 }}>{spanishText}</p>
          )}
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
          {hasLangAttr ? 'lang="es"' : 'no lang attr'}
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
          <SpeakButton text={spanishText} lang={hasLangAttr ? 'es' : 'en'} />
        </div>
      </div>
    </>
  )
}

export default function LanguageOfParts() {
  const description =
    'When content includes text in a different language, that text must be wrapped in an element with the appropriate lang attribute so screen readers can switch pronunciation rules. Without it, a screen reader applies the page\'s default language phonetics to foreign text, producing incomprehensible output. This applies to any inline phrase, quote, or proper noun in a different language.'

  const whyItMatters = (
    <div style={{ lineHeight: '1.8' }}>
      <p style={{ marginBottom: '16px' }}>
        Screen readers rely on the <code>lang</code> attribute to load the correct pronunciation
        engine for each language. When a screen reader encounters <code>lang="es"</code>, it
        switches to a Spanish voice profile — adjusting phonemes, cadence, and stress patterns.
        Without this attribute, the screen reader applies English pronunciation rules to Spanish
        words, producing garbled, incomprehensible output.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This isn't a minor inconvenience. For a blind user navigating a multilingual page,
        hearing their native language mangled by an English pronunciation engine is the auditory
        equivalent of seeing text rendered in the wrong character set — it becomes unrecognizable
        noise instead of meaningful content.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Real-World Impact
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Consider an international university website. Course descriptions include names and
        phrases in French, Mandarin, and Arabic. A blind student using JAWS or NVDA hears
        the French department name "Département des Sciences" read with American English
        phonetics — making it unrecognizable. With <code>lang="fr"</code> on the wrapping
        element, the screen reader loads a French voice and pronounces it correctly.
      </p>

      <p style={{ marginBottom: '16px' }}>
        Government websites in multilingual countries like Canada, Switzerland, or India
        frequently mix languages. Legal disclaimers in French, community information in
        Punjabi, or official forms in Welsh all require proper <code>lang</code> attributes
        for screen reader users to access the content meaningfully.
      </p>

      <p style={{ marginBottom: '16px' }}>
        E-commerce sites selling international products often include product names, descriptions,
        or customer reviews in other languages. A review written in Japanese within an English
        product page needs <code>lang="ja"</code> so screen readers can switch to a Japanese
        voice engine — otherwise the text is skipped or read as nonsense.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        How Screen Reader Voice Switching Works
      </h3>
      <p style={{ marginBottom: '16px' }}>
        Modern screen readers like NVDA, JAWS, and VoiceOver maintain multiple voice
        profiles. Each profile contains pronunciation rules specific to a language —
        vowel sounds, consonant clusters, intonation patterns, and stress placement.
        When the screen reader encounters a <code>lang</code> attribute, it dynamically
        swaps the active voice profile for that section of content, then switches back
        when the element ends.
      </p>

      <p style={{ marginBottom: '16px' }}>
        This switching happens at the element boundary. A <code>&lt;span lang="es"&gt;</code>
        triggers the switch for everything inside that span. A <code>&lt;blockquote lang="de"&gt;</code>
        triggers it for the entire quote. The key point: the <code>lang</code> attribute
        can go on any HTML element — <code>span</code>, <code>p</code>, <code>div</code>,
        <code>blockquote</code>, <code>td</code>, or any other tag that wraps the
        foreign-language content.
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Common Mistakes
      </h3>
      <p style={{ marginBottom: '16px' }}>
        <strong>Only marking the page language:</strong> Setting <code>lang="en"</code> on the
        <code>&lt;html&gt;</code> element (SC 3.1.1) is necessary but not sufficient. If your
        page contains content in other languages, each section needs its own <code>lang</code>
        attribute. The page-level attribute sets the default; part-level attributes override it
        for specific sections.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Using the wrong language code:</strong> Language codes follow BCP 47 (based
        on ISO 639). Spanish is <code>es</code>, not <code>sp</code>. Chinese simplified is
        <code>zh-Hans</code>, not <code>cn</code>. Japanese is <code>ja</code>, not
        <code>jp</code>. Using incorrect codes means the screen reader can't find the right
        voice profile.
      </p>

      <p style={{ marginBottom: '16px' }}>
        <strong>Skipping proper nouns and short phrases:</strong> Even a single foreign word
        benefits from a <code>lang</code> attribute. A restaurant name like "Chez Marie"
        on an English page should be wrapped in <code>&lt;span lang="fr"&gt;</code> so
        the screen reader pronounces the "ch" as "sh" rather than "ch" as in "cheese."
      </p>

      <h3 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '16px' }}>
        Implementation
      </h3>
      <p>
        The fix is lightweight — wrap the foreign-language text in any HTML element with the
        correct <code>lang</code> attribute. For inline text, <code>&lt;span&gt;</code> works
        well. For block content, use the natural block element (<code>p</code>, <code>blockquote</code>,
        <code>div</code>). The browser and screen reader handle the rest. CSS also responds
        to language attributes via the <code>:lang()</code> pseudo-class, allowing you to
        adjust typography — for example, using a different font for CJK characters or adjusting
        line-height for Arabic script.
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

  const goodCode = `<p lang="es">
  Bienvenidos a nuestro sitio web.
  Estamos muy contentos de que estés aquí...
</p>`

  const badCode = `<p>
  Bienvenidos a nuestro sitio web.
  Estamos muy contentos de que estés aquí...
</p>`

  return (
    <ExamplePair
      criterion="3.1.2"
      testing="partial"
      level="AA"
      title="Language of Parts"
      principle="Understandable"
      description={description}
      goodExample={<LanguagePartsDemo hasLangAttr />}
      badExample={<LanguagePartsDemo hasLangAttr={false} />}
      goodCode={goodCode}
      badCode={badCode}
      whyItMatters={whyItMatters}
      techniques={techniques}
      relatedCriteria={[
        {
          criterion: '3.1.1',
          path: '/understandable/language-of-page',
          label: 'Language of Page',
          reason: 'Establishes page-level language context',
        },
      ]}
    />
  )
}
