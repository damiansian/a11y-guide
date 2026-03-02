export const principleColors = {
  Perceivable: 'var(--color-perceivable)',
  Operable: 'var(--color-operable)',
  Understandable: 'var(--color-understandable)',
  Robust: 'var(--color-robust)',
}

// testing: 'auto' = axe-core catches it, 'partial' = axe flags some but manual review needed, 'manual' = requires manual testing
export const topicGroups = [
  // ═══════════════════════════════════════
  // PERCEIVABLE
  // ═══════════════════════════════════════
  {
    principle: 'Perceivable',
    title: 'Text Alternatives',
    guideline: '1.1',
    items: [
      { label: 'Non-text Content', criterion: '1.1.1', level: 'A', path: '/perceivable/non-text-content', testing: 'partial' },
    ],
  },
  {
    principle: 'Perceivable',
    title: 'Time-based Media',
    guideline: '1.2',
    items: [
      { label: 'Audio & Video Only', criterion: '1.2.1', level: 'A', path: '/perceivable/audio-video-only', testing: 'manual' },
      { label: 'Captions: Prerecorded', criterion: '1.2.2', level: 'A', path: '/perceivable/captions-prerecorded', testing: 'manual' },
      { label: 'Audio Desc. or Media Alt', criterion: '1.2.3', level: 'A', path: '/perceivable/audio-description-alt', testing: 'manual' },
      { label: 'Captions: Live', criterion: '1.2.4', level: 'AA', path: '/perceivable/captions-live', testing: 'manual' },
      { label: 'Audio Description', criterion: '1.2.5', level: 'AA', path: '/perceivable/audio-description', testing: 'manual' },
    ],
  },
  {
    principle: 'Perceivable',
    title: 'Adaptable',
    guideline: '1.3',
    items: [
      { label: 'Info and Relationships', criterion: '1.3.1', level: 'A', path: '/perceivable/info-relationships', testing: 'partial' },
      { label: 'Meaningful Sequence', criterion: '1.3.2', level: 'A', path: '/perceivable/meaningful-sequence', testing: 'manual' },
      { label: 'Sensory Characteristics', criterion: '1.3.3', level: 'A', path: '/perceivable/sensory-characteristics', testing: 'manual' },
      { label: 'Orientation', criterion: '1.3.4', level: 'AA', path: '/perceivable/orientation', testing: 'manual' },
      { label: 'Input Purpose', criterion: '1.3.5', level: 'AA', path: '/perceivable/identify-input-purpose', testing: 'partial' },
    ],
  },
  {
    principle: 'Perceivable',
    title: 'Distinguishable',
    guideline: '1.4',
    items: [
      { label: 'Use of Color', criterion: '1.4.1', level: 'A', path: '/perceivable/use-of-color', testing: 'manual' },
      { label: 'Audio Control', criterion: '1.4.2', level: 'A', path: '/perceivable/audio-control', testing: 'manual' },
      { label: 'Contrast', criterion: '1.4.3', level: 'AA', path: '/perceivable/contrast-minimum', testing: 'auto' },
      { label: 'Resize Text', criterion: '1.4.4', level: 'AA', path: '/perceivable/resize-text', testing: 'manual' },
      { label: 'Images of Text', criterion: '1.4.5', level: 'AA', path: '/perceivable/images-of-text', testing: 'manual' },
      { label: 'Reflow', criterion: '1.4.10', level: 'AA', path: '/perceivable/reflow', testing: 'manual' },
      { label: 'Non-text Contrast', criterion: '1.4.11', level: 'AA', path: '/perceivable/non-text-contrast', testing: 'partial' },
      { label: 'Text Spacing', criterion: '1.4.12', level: 'AA', path: '/perceivable/text-spacing', testing: 'manual' },
      { label: 'Content on Hover/Focus', criterion: '1.4.13', level: 'AA', path: '/perceivable/content-hover-focus', testing: 'manual' },
    ],
  },

  // ═══════════════════════════════════════
  // OPERABLE
  // ═══════════════════════════════════════
  {
    principle: 'Operable',
    title: 'Keyboard Accessible',
    guideline: '2.1',
    items: [
      { label: 'Keyboard', criterion: '2.1.1', level: 'A', path: '/operable/keyboard', testing: 'manual' },
      { label: 'No Keyboard Trap', criterion: '2.1.2', level: 'A', path: '/operable/no-keyboard-trap', testing: 'manual' },
      { label: 'Key Shortcuts', criterion: '2.1.4', level: 'A', path: '/operable/character-key-shortcuts', testing: 'manual' },
    ],
  },
  {
    principle: 'Operable',
    title: 'Enough Time',
    guideline: '2.2',
    items: [
      { label: 'Timing Adjustable', criterion: '2.2.1', level: 'A', path: '/operable/timing-adjustable', testing: 'manual' },
      { label: 'Pause, Stop, Hide', criterion: '2.2.2', level: 'A', path: '/operable/pause-stop-hide', testing: 'manual' },
    ],
  },
  {
    principle: 'Operable',
    title: 'Seizures & Physical',
    guideline: '2.3',
    items: [
      { label: 'Three Flashes', criterion: '2.3.1', level: 'A', path: '/operable/three-flashes', testing: 'manual' },
    ],
  },
  {
    principle: 'Operable',
    title: 'Navigable',
    guideline: '2.4',
    items: [
      { label: 'Bypass Blocks', criterion: '2.4.1', level: 'A', path: '/operable/bypass-blocks', testing: 'auto' },
      { label: 'Page Titled', criterion: '2.4.2', level: 'A', path: '/operable/page-titled', testing: 'auto' },
      { label: 'Focus Order', criterion: '2.4.3', level: 'A', path: '/operable/focus-order', testing: 'manual' },
      { label: 'Link Purpose', criterion: '2.4.4', level: 'A', path: '/operable/link-purpose', testing: 'partial' },
      { label: 'Multiple Ways', criterion: '2.4.5', level: 'AA', path: '/operable/multiple-ways', testing: 'manual' },
      { label: 'Headings and Labels', criterion: '2.4.6', level: 'AA', path: '/operable/headings-labels', testing: 'partial' },
      { label: 'Focus Visible', criterion: '2.4.7', level: 'AA', path: '/operable/focus-visible', testing: 'manual' },
      { label: 'Focus Not Obscured', criterion: '2.4.11', level: 'AA', path: '/operable/focus-not-obscured', testing: 'manual' },
      { label: 'Focus Appearance', criterion: '2.4.13', level: 'AA', path: '/operable/focus-appearance', testing: 'manual' },
    ],
  },
  {
    principle: 'Operable',
    title: 'Input Modalities',
    guideline: '2.5',
    items: [
      { label: 'Pointer Gestures', criterion: '2.5.1', level: 'A', path: '/operable/pointer-gestures', testing: 'manual' },
      { label: 'Pointer Cancellation', criterion: '2.5.2', level: 'A', path: '/operable/pointer-cancellation', testing: 'manual' },
      { label: 'Label in Name', criterion: '2.5.3', level: 'A', path: '/operable/label-in-name', testing: 'partial' },
      { label: 'Motion Actuation', criterion: '2.5.4', level: 'A', path: '/operable/motion-actuation', testing: 'manual' },
      { label: 'Dragging Movements', criterion: '2.5.7', level: 'A', path: '/operable/dragging-movements', testing: 'manual' },
      { label: 'Target Size', criterion: '2.5.8', level: 'AA', path: '/operable/target-size', testing: 'auto' },
    ],
  },

  // ═══════════════════════════════════════
  // UNDERSTANDABLE
  // ═══════════════════════════════════════
  {
    principle: 'Understandable',
    title: 'Readable',
    guideline: '3.1',
    items: [
      { label: 'Language of Page', criterion: '3.1.1', level: 'A', path: '/understandable/language-of-page', testing: 'auto' },
      { label: 'Language of Parts', criterion: '3.1.2', level: 'AA', path: '/understandable/language-of-parts', testing: 'partial' },
    ],
  },
  {
    principle: 'Understandable',
    title: 'Predictable',
    guideline: '3.2',
    items: [
      { label: 'On Focus', criterion: '3.2.1', level: 'A', path: '/understandable/on-focus', testing: 'manual' },
      { label: 'On Input', criterion: '3.2.2', level: 'A', path: '/understandable/on-input', testing: 'manual' },
      { label: 'Consistent Navigation', criterion: '3.2.3', level: 'AA', path: '/understandable/consistent-navigation', testing: 'manual' },
      { label: 'Consistent Identification', criterion: '3.2.4', level: 'AA', path: '/understandable/consistent-identification', testing: 'manual' },
      { label: 'Consistent Help', criterion: '3.2.6', level: 'A', path: '/understandable/consistent-help', testing: 'manual' },
    ],
  },
  {
    principle: 'Understandable',
    title: 'Input Assistance',
    guideline: '3.3',
    items: [
      { label: 'Error Identification', criterion: '3.3.1', level: 'A', path: '/understandable/error-identification', testing: 'partial' },
      { label: 'Labels or Instructions', criterion: '3.3.2', level: 'A', path: '/understandable/labels-or-instructions', testing: 'partial' },
      { label: 'Error Suggestion', criterion: '3.3.3', level: 'AA', path: '/understandable/error-suggestion', testing: 'manual' },
      { label: 'Error Prevention', criterion: '3.3.4', level: 'AA', path: '/understandable/error-prevention', testing: 'manual' },
      { label: 'Redundant Entry', criterion: '3.3.7', level: 'A', path: '/understandable/redundant-entry', testing: 'manual' },
      { label: 'Accessible Auth', criterion: '3.3.8', level: 'AA', path: '/understandable/accessible-authentication', testing: 'manual' },
    ],
  },

  // ═══════════════════════════════════════
  // ROBUST
  // ═══════════════════════════════════════
  {
    principle: 'Robust',
    title: 'Compatible',
    guideline: '4.1',
    items: [
      { label: 'Name, Role, Value', criterion: '4.1.2', level: 'A', path: '/robust/name-role-value', testing: 'partial' },
      { label: 'Status Messages', criterion: '4.1.3', level: 'AA', path: '/robust/status-messages', testing: 'partial' },
    ],
  },
]

// Flat list of all criteria for quick lookups
export const allCriteria = topicGroups.flatMap((g) =>
  g.items.map((item) => ({ ...item, principle: g.principle, guideline: g.guideline, guidelineTitle: g.title }))
)
