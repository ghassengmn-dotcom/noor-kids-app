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
      rate: 0.86,
      pitch: 1.32,
      azure: { voice: 'ar-SA-ZariyahNeural', pitch: '+12%', rate: '-8%' },
      google: { languageCode: 'ar-XA', name: 'ar-XA-Wavenet-A', pitch: 4.0, rate: 0.88 },
      browserPatterns: [/zariyah/i, /sana/i, /mariam/i, /salma/i, /natural/i, /neural/i, /google/i]
    },
    {
      id: 'mother',
      name: 'سلمى',
      role: 'أم / معلمة دافئة',
      rate: 0.80,
      pitch: 1.05,
      azure: { voice: 'ar-EG-SalmaNeural', pitch: '+2%', rate: '-10%' },
      google: { languageCode: 'ar-XA', name: 'ar-XA-Wavenet-D', pitch: 0.5, rate: 0.84 },
      browserPatterns: [/salma/i, /laila/i, /fatima/i, /amina/i, /zariyah/i, /natural/i, /google/i]
    },
    {
      id: 'father',
      name: 'حامد',
      role: 'أب / راوي هادئ',
      rate: 0.80,
      pitch: 0.92,
      azure: { voice: 'ar-SA-HamedNeural', pitch: '0%', rate: '-10%' },
      google: { languageCode: 'ar-XA', name: 'ar-XA-Wavenet-B', pitch: -1.0, rate: 0.84 },
      browserPatterns: [/hamed/i, /majed/i, /tarik/i, /taim/i, /naayf/i, /male/i, /natural/i, /google/i]
    }
  ],
  de: [
    {
      id: 'child',
      name: 'Gisela',
      role: 'Kinderstimme',
      rate: 0.88,
      pitch: 1.30,
      azure: { voice: 'de-DE-GiselaNeural', pitch: '0%', rate: '-8%' },
      google: { languageCode: 'de-DE', name: 'de-DE-Wavenet-F', pitch: 4.0, rate: 0.88 },
      browserPatterns: [/gisela/i, /amala/i, /helena/i, /anna/i, /natural/i, /neural/i, /google/i]
    },
    {
      id: 'mother',
      name: 'Katja',
      role: 'Mutter / Lehrerin',
      rate: 0.82,
      pitch: 1.04,
      azure: { voice: 'de-DE-KatjaNeural', pitch: '+1%', rate: '-8%' },
      google: { languageCode: 'de-DE', name: 'de-DE-Wavenet-C', pitch: 0.0, rate: 0.85 },
      browserPatterns: [/katja/i, /vicki/i, /amala/i, /anna/i, /petra/i, /natural/i, /google/i]
    },
    {
      id: 'father',
      name: 'Conrad',
      role: 'Vater / Erzähler',
      rate: 0.82,
      pitch: 0.92,
      azure: { voice: 'de-DE-ConradNeural', pitch: '0%', rate: '-8%' },
      google: { languageCode: 'de-DE', name: 'de-DE-Wavenet-B', pitch: -1.0, rate: 0.85 },
      browserPatterns: [/conrad/i, /killian/i, /markus/i, /stefan/i, /martin/i, /male/i, /natural/i]
    }
  ],
  fr: [
    {
      id: 'child',
      name: 'Éloïse',
      role: 'Voix d’enfant',
      rate: 0.88,
      pitch: 1.30,
      azure: { voice: 'fr-FR-EloiseNeural', pitch: '0%', rate: '-8%' },
      google: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-C', pitch: 4.0, rate: 0.88 },
      browserPatterns: [/eloise/i, /denise/i, /amelie/i, /audrey/i, /natural/i, /neural/i, /google/i]
    },
    {
      id: 'mother',
      name: 'Denise',
      role: 'Maman / Maîtresse',
      rate: 0.82,
      pitch: 1.04,
      azure: { voice: 'fr-FR-DeniseNeural', pitch: '+1%', rate: '-8%' },
      google: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-A', pitch: 0.0, rate: 0.85 },
      browserPatterns: [/denise/i, /amelie/i, /celine/i, /marie/i, /audrey/i, /natural/i, /google/i]
    },
    {
      id: 'father',
      name: 'Henri',
      role: 'Papa / Conteur',
      rate: 0.82,
      pitch: 0.92,
      azure: { voice: 'fr-FR-HenriNeural', pitch: '0%', rate: '-8%' },
      google: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-B', pitch: -1.0, rate: 0.85 },
      browserPatterns: [/henri/i, /thomas/i, /nicolas/i, /paul/i, /male/i, /natural/i]
    }
  ],
  en: [
    {
      id: 'child',
      name: 'Ana',
      role: 'Child Voice',
      rate: 0.88,
      pitch: 1.32,
      azure: { voice: 'en-US-AnaNeural', pitch: '0%', rate: '-8%' },
      google: { languageCode: 'en-US', name: 'en-US-Wavenet-F', pitch: 4.0, rate: 0.88 },
      browserPatterns: [/ana/i, /maisie/i, /aria/i, /samantha/i, /natural/i, /neural/i, /google/i]
    },
    {
      id: 'mother',
      name: 'Jenny',
      role: 'Warm Teacher',
      rate: 0.82,
      pitch: 1.04,
      azure: { voice: 'en-US-JennyNeural', pitch: '+1%', rate: '-8%' },
      google: { languageCode: 'en-US', name: 'en-US-Wavenet-C', pitch: 0.0, rate: 0.85 },
      browserPatterns: [/jenny/i, /samantha/i, /karen/i, /aria/i, /ava/i, /natural/i, /google/i]
    },
    {
      id: 'father',
      name: 'Guy',
      role: 'Calm Storyteller',
      rate: 0.82,
      pitch: 0.92,
      azure: { voice: 'en-US-GuyNeural', pitch: '0%', rate: '-8%' },
      google: { languageCode: 'en-US', name: 'en-US-Wavenet-D', pitch: -1.0, rate: 0.85 },
      browserPatterns: [/guy/i, /christopher/i, /daniel/i, /alex/i, /arthur/i, /male/i, /natural/i]
    }
  ]
};

export function getVoiceEntry(lang, profileId) {
  const list = VOICE_CATALOG[lang] || VOICE_CATALOG.ar;
  return list.find((v) => v.id === profileId) || list[0];
}
