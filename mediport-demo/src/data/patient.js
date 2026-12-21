/*
 * SYNTHETIC demo patient — not a real person, not thesis data.
 * Content mirrors the Figma Snapshot frame (2235:3775).
 * Rich text: a string, or an array of segments where
 *   "plain", { b: "bold" }, { u: "underlined term" }.
 * Later, the Upload → AI extraction step will append to `timeline`.
 */
export const patient = {
  name: 'Lin Xiao',
  meta: ['24 / Female / Single', 'Nanjing, Jiangsu Province'],

  accommodations: {
    intro: 'Please help ensure clear communication:',
    items: [
      {
        icon: '👤',
        title: 'Face the patient when speaking',
        detail: 'Helps the patient follow lip movement',
      },
      {
        icon: '📝',
        title: 'Confirm important information in writing',
        detail: 'Especially instructions, treatment decisions, and follow-up plans.',
      },
      {
        icon: '🎙️',
        title: 'Voice-to-text support enabled',
        detail: 'Use alongside face-to-face communication when appropriate.',
      },
    ],
  },

  currentConcern: [
    'The patient recently developed ',
    { u: 'left-sided tinnitus for one month' },
    '. She wants to know the possible cause and whether it is related to her existing condition.',
  ],

  keyFacts: [
    ['Previous diagnosis: ', { b: 'Neurofibromatosis Type 2' }, ' (NF2), diagnosed June 2024'],
    [{ b: 'Status post right vestibular schwannoma resection' }],
    [{ b: 'Right-sided hearing loss' }, ' (moderate, WHO 1997 standard)'],
  ],

  timeline: [
    {
      id: '2024-05',
      month: 'May',
      year: '2024',
      place: 'Outpatient Clinic, Zhongshan Hospital, Fudan University',
      body: [
        [
          'The patient visited the outpatient clinic due to right-sided hearing loss and intermittent tinnitus for one year.',
        ],
      ],
      action: 'details',
      sources: ['Outpatient record'],
    },
    {
      id: '2024-06',
      month: 'June',
      year: '2024',
      place: 'Outpatient Clinic, Zhongshan Hospital, Fudan University',
      body: [
        [
          { u: 'Craniocerebral contrast-enhanced MRI' },
          ' and ',
          { u: 'Pure Tone Audiometry' },
          ' were completed, suggesting a ',
          { b: 'right vestibular schwannoma' },
          ' and ',
          { b: 'right-sided moderate hearing loss.' },
        ],
        ['The patient was diagnosed with ', { b: 'Neurofibromatosis Type 2 (NF2).' }],
      ],
      action: 'details',
      sources: ['MRI report', 'Audiometry report'],
    },
    {
      id: '2024-07',
      month: 'July',
      year: '2024',
      place: 'Outpatient Clinic, Zhongshan Hospital, Fudan University',
      body: [['The patient underwent right vestibular schwannoma resection.']],
      action: 'details',
      sources: ['Surgical discharge summary'],
    },
    {
      id: '2025',
      year: '2025',
      place: 'Outpatient Clinic, Zhongshan Hospital, Fudan University',
      // Figma repeats the resection text here (placeholder). Synthetic follow-up used instead.
      body: [['Annual post-operative follow-up MRI. No recurrence on the right side.']],
      action: 'link',
      sources: ['Follow-up MRI report'],
    },
    {
      id: '2026',
      year: '2026',
      place: 'Outpatient Clinic, Nanjing Drum Tower Hospital',
      body: [['Routine follow-up. Hearing on the right side stable; no new symptoms reported.']],
      action: 'link',
      sources: ['Follow-up note'],
    },
  ],

  note: 'No radiotherapy or medication treatment has been received.',
};
