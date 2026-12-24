#!/usr/bin/env node
// ============================================================================
// Noor Kids — Studio 3-Voices-Per-Language Pack Generator
//
// Supports all 3 languages (ar, de, en) × 3 curated voices (child, mother, father):
//   Export scripts for all languages:
//     node scripts/generate-voice-pack.mjs --export-script --lang=all
//
//   Generate MP3s via Azure Neural TTS (all 3 voices per language):
//     AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=westeurope node scripts/generate-voice-pack.mjs --provider=azure --lang=all --voice=all
//
//   Generate MP3s via Google Cloud TTS:
//     GOOGLE_TTS_API_KEY=... node scripts/generate-voice-pack.mjs --provider=google --lang=all --voice=all
//
//   Generate MP3s via ElevenLabs (pass voice ID per profile via env):
//     ELEVENLABS_API_KEY=... ELEVENLABS_VOICE_ID=... node scripts/generate-voice-pack.mjs --provider=elevenlabs --lang=ar --voice=child
//
// Output: audio/<lang>/<voiceId>/<clipId>.mp3 (played offline automatically by SoundEngine!)
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA } from '../src/data/curriculum.js';
import { VOICE_CATALOG } from '../src/data/voices.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function parseArgs() {
  const args = {};
  for (const arg of process.argv.slice(2)) {
    const [k, v] = arg.replace(/^--/, '').split('=');
    args[k] = v === undefined ? true : v;
  }
  return args;
}

function collectClips(lang) {
  const cfg = DATA[lang];
  if (!cfg) throw new Error(`Unsupported language: ${lang}`);
  const clips = [];
  for (const section of ['letters', 'animals', 'objects', 'vegetables', 'fruits', 'transport', 'galaxy', 'words']) {
    for (const item of cfg[section]) {
      clips.push({ id: item.id, text: item.speak || item.word });
    }
  }
  clips.push(
    { id: 'grade-great', text: cfg.ui.gradeGreat },
    { id: 'grade-good', text: cfg.ui.gradeGood },
    { id: 'grade-retry', text: cfg.ui.gradeRetry }
  );
  return clips;
}

async function generateAzure(clips, lang, voiceCfg, outDir) {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION || 'westeurope';
  if (!key) throw new Error('Missing AZURE_SPEECH_KEY');

  const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const { voice, pitch, rate } = voiceCfg.azure;

  for (const clip of clips) {
    const ssml = `<speak version="1.0" xml:lang="${DATA[lang].speechLang}"><voice name="${voice}"><prosody rate="${rate}" pitch="${pitch}">${clip.text}</prosody></voice></speak>`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3'
      },
      body: ssml
    });
    if (!res.ok) throw new Error(`Azure TTS error ${res.status} on ${lang}/${voiceCfg.id}/${clip.id}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(path.join(outDir, `${clip.id}.mp3`), buf);
  }
  console.log(`Generated ${clips.length} Azure MP3 clips -> ${outDir} (${voice})`);
}

async function generateGoogleCloud(clips, lang, voiceCfg, outDir) {
  const apiKey = process.env.GOOGLE_TTS_API_KEY;
  if (!apiKey) throw new Error('Missing GOOGLE_TTS_API_KEY');
  const { languageCode, name, pitch, rate } = voiceCfg.google;
  const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;

  for (const clip of clips) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text: clip.text },
        voice: { languageCode, name },
        audioConfig: { audioEncoding: 'MP3', speakingRate: rate, pitch }
      })
    });
    if (!res.ok) throw new Error(`Google TTS error ${res.status} on ${lang}/${voiceCfg.id}/${clip.id}`);
    const json = await res.json();
    const buf = Buffer.from(json.audioContent, 'base64');
    fs.writeFileSync(path.join(outDir, `${clip.id}.mp3`), buf);
  }
  console.log(`Generated ${clips.length} Google Cloud MP3 clips -> ${outDir} (${name})`);
}

async function generateElevenLabs(clips, lang, voiceCfg, outDir) {
  const key = process.env.ELEVENLABS_API_KEY;
  const envSpecific = process.env[`ELEVENLABS_VOICE_${lang.toUpperCase()}_${voiceCfg.id.toUpperCase()}`];
  const voiceId = envSpecific || process.env.ELEVENLABS_VOICE_ID;
  if (!key || !voiceId) throw new Error('Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID');

  for (const clip of clips) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': key,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg'
      },
      body: JSON.stringify({
        text: clip.text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.65, similarity_boost: 0.80, style: 0.35 }
      })
    });
    if (!res.ok) throw new Error(`ElevenLabs error ${res.status} on ${lang}/${voiceCfg.id}/${clip.id}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(path.join(outDir, `${clip.id}.mp3`), buf);
  }
  console.log(`Generated ${clips.length} ElevenLabs MP3 clips -> ${outDir}`);
}

async function main() {
  const args = parseArgs();
  const langs = args.lang === 'all' ? Object.keys(DATA) : [args.lang || 'ar'];

  for (const lang of langs) {
    const clips = collectClips(lang);
    const allVoices = VOICE_CATALOG[lang];
    const targetVoices = (!args.voice || args.voice === 'all')
      ? allVoices
      : allVoices.filter((v) => v.id === args.voice);

    if (!targetVoices.length) throw new Error(`Unknown voice profile: ${args.voice}`);

    if (args['export-script'] || !args.provider) {
      const langDir = path.join(rootDir, 'audio', lang);
      fs.mkdirSync(langDir, { recursive: true });
      const manifestPath = path.join(langDir, 'voice-script.json');
      fs.writeFileSync(
        manifestPath,
        JSON.stringify({
          lang,
          voices: allVoices.map(({ id, name, role, azure, google }) => ({ id, name, role, azure, google })),
          count: clips.length,
          clips
        }, null, 2),
        'utf8'
      );
      console.log(`Exported ${clips.length} clips + 3 curated voices -> ${manifestPath}`);
      continue;
    }

    for (const voiceCfg of targetVoices) {
      const outDir = path.join(rootDir, 'audio', lang, voiceCfg.id);
      fs.mkdirSync(outDir, { recursive: true });
      if (args.provider === 'azure') {
        await generateAzure(clips, lang, voiceCfg, outDir);
      } else if (args.provider === 'google') {
        await generateGoogleCloud(clips, lang, voiceCfg, outDir);
      } else if (args.provider === 'elevenlabs') {
        await generateElevenLabs(clips, lang, voiceCfg, outDir);
      } else {
        throw new Error(`Unknown provider: ${args.provider}`);
      }
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
