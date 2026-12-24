// ============================================================================
// Curated 3-Voice Catalog per Language (Arabic, German, English)
// Each language provides 3 distinct, clear, child-friendly voice characters:
//   1. child  — bright, cheerful child / child-like voice
//   2. mother — warm, clear female teacher / mother voice
//   3. father — calm, reassuring male storyteller / father voice
// ============================================================================

export const VOICE_CATALOG = {
  ar: [
    {
      id: 'child',
      name: 'نور',
      role: 'طفولي مرح',
      rate: 0.94,
      pitch: 1.62,
      chime: [784, 1046.5],
      azure: { voice: 'ar-SA-ZariyahNeural', pitch: '+16%', rate: '-5%' },
      google: { languageCode: 'ar-XA', name: 'ar-XA-Wavenet-A', pitch: 5.0, rate: 0.90 },
      browserPatterns: [/zariyah/i, /sana/i, /mariam/i, /salma/i, /female/i, /natural/i, /neural/i]
    },
    {
      id: 'mother',
      name: 'سلمى',
      role: 'أم / معلمة دافئة',
      rate: 0.84,
      pitch: 1.12,
      chime: [523.25, 659.25],
      azure: { voice: 'ar-EG-SalmaNeural', pitch: '+2%', rate: '-10%' },
      google: { languageCode: 'ar-XA', name: 'ar-XA-Wavenet-D', pitch: 0.5, rate: 0.84 },
      browserPatterns: [/salma/i, /laila/i, /fatima/i, /amina/i, /zariyah/i, /google/i, /natural/i]
    },
    {
      id: 'father',
      name: 'حامد',
      role: 'أب / راوي هادئ',
      rate: 0.78,
      pitch: 0.62,
      chime: [293.66, 392.0],
      azure: { voice: 'ar-SA-HamedNeural', pitch: '-4%', rate: '-10%' },
      google: { languageCode: 'ar-XA', name: 'ar-XA-Wavenet-B', pitch: -2.0, rate: 0.82 },
      browserPatterns: [/hamed/i, /majed/i, /tarik/i, /taim/i, /naayf/i, /male/i, /natural/i]
    }
  ],
  de: [
    {
      id: 'child',
      name: 'Gisela',
      role: 'Kinderstimme',
      rate: 0.95,
      pitch: 1.60,
      chime: [784, 1046.5],
      azure: { voice: 'de-DE-GiselaNeural', pitch: '0%', rate: '-6%' },
      google: { languageCode: 'de-DE', name: 'de-DE-Wavenet-F', pitch: 5.0, rate: 0.90 },
      browserPatterns: [/gisela/i, /amala/i, /helena/i, /anna/i, /female/i, /natural/i, /neural/i]
    },
    {
      id: 'mother',
      name: 'Katja',
      role: 'Mutter / Lehrerin',
      rate: 0.84,
      pitch: 1.10,
      chime: [523.25, 659.25],
      azure: { voice: 'de-DE-KatjaNeural', pitch: '+1%', rate: '-8%' },
      google: { languageCode: 'de-DE', name: 'de-DE-Wavenet-C', pitch: 0.0, rate: 0.85 },
      browserPatterns: [/katja/i, /vicki/i, /petra/i, /anna/i, /google/i, /natural/i]
    },
    {
      id: 'father',
      name: 'Conrad',
      role: 'Vater / Erzähler',
      rate: 0.78,
      pitch: 0.62,
      chime: [293.66, 392.0],
      azure: { voice: 'de-DE-ConradNeural', pitch: '-4%', rate: '-8%' },
      google: { languageCode: 'de-DE', name: 'de-DE-Wavenet-B', pitch: -2.0, rate: 0.82 },
      browserPatterns: [/conrad/i, /killian/i, /markus/i, /stefan/i, /martin/i, /male/i]
    }
  ],
  fr: [
    {
      id: 'child',
      name: 'Éloïse',
      role: 'Voix d’enfant',
      rate: 0.95,
      pitch: 1.60,
      chime: [784, 1046.5],
      azure: { voice: 'fr-FR-EloiseNeural', pitch: '0%', rate: '-6%' },
      google: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-C', pitch: 5.0, rate: 0.90 },
      browserPatterns: [/eloise/i, /amelie/i, /audrey/i, /denise/i, /female/i, /natural/i]
    },
    {
      id: 'mother',
      name: 'Denise',
      role: 'Maman / Maîtresse',
      rate: 0.84,
      pitch: 1.10,
      chime: [523.25, 659.25],
      azure: { voice: 'fr-FR-DeniseNeural', pitch: '+1%', rate: '-8%' },
      google: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-A', pitch: 0.0, rate: 0.85 },
      browserPatterns: [/denise/i, /celine/i, /marie/i, /amelie/i, /google/i, /natural/i]
    },
    {
      id: 'father',
      name: 'Henri',
      role: 'Papa / Conteur',
      rate: 0.78,
      pitch: 0.62,
      chime: [293.66, 392.0],
      azure: { voice: 'fr-FR-HenriNeural', pitch: '-4%', rate: '-8%' },
      google: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-B', pitch: -2.0, rate: 0.82 },
      browserPatterns: [/henri/i, /thomas/i, /nicolas/i, /paul/i, /male/i]
    }
  ],
  en: [
    {
      id: 'child',
      name: 'Ana',
      role: 'Child Voice',
      rate: 0.95,
      pitch: 1.62,
      chime: [784, 1046.5],
      azure: { voice: 'en-US-AnaNeural', pitch: '0%', rate: '-6%' },
      google: { languageCode: 'en-US', name: 'en-US-Wavenet-F', pitch: 5.0, rate: 0.90 },
      browserPatterns: [/ana/i, /maisie/i, /aria/i, /samantha/i, /female/i, /natural/i]
    },
    {
      id: 'mother',
      name: 'Jenny',
      role: 'Warm Teacher',
      rate: 0.84,
      pitch: 1.10,
      chime: [523.25, 659.25],
      azure: { voice: 'en-US-JennyNeural', pitch: '+1%', rate: '-8%' },
      google: { languageCode: 'en-US', name: 'en-US-Wavenet-C', pitch: 0.0, rate: 0.85 },
      browserPatterns: [/jenny/i, /samantha/i, /karen/i, /ava/i, /google/i, /natural/i]
    },
    {
      id: 'father',
      name: 'Guy',
      role: 'Calm Storyteller',
      rate: 0.78,
      pitch: 0.62,
      chime: [293.66, 392.0],
      azure: { voice: 'en-US-GuyNeural', pitch: '-4%', rate: '-8%' },
      google: { languageCode: 'en-US', name: 'en-US-Wavenet-D', pitch: -2.0, rate: 0.82 },
      browserPatterns: [/guy/i, /christopher/i, /daniel/i, /alex/i, /arthur/i, /male/i]
    }
  ]
};

export function getVoiceEntry(lang, profileId) {
  const list = VOICE_CATALOG[lang] || VOICE_CATALOG.ar;
  return list.find((v) => v.id === profileId) || list[0];
}
