// ============================================================================
// Gentle Audio Engine:
// Playback priority:
//   1. Parent's own recorded voice (IndexedDB)
//   2. Bundled high-clarity MP3 voice pack (./audio/<lang>/<key>.mp3)
//   3. Smart-ranked Web Speech voice (prefers Neural/Natural/clear female voices)
//      with configurable 'child' (bright & clear) or 'calm' (teacher) profile.
// ============================================================================

import { DATA } from '../data/curriculum.js';
import { getVoiceEntry } from '../data/voices.js';

function scoreVoiceForProfile(voice, targetLang, patterns) {
  let score = 0;
  const name = `${voice.name || ''} ${voice.voiceURI || ''}`;
  if (voice.lang && voice.lang.toLowerCase() === targetLang) score += 16;
  if (voice.localService) score += 3;
  for (let i = 0; i < patterns.length; i++) {
    if (patterns[i].test(name)) {
      score += 60 - i * 5;
      break;
    }
  }
  return score;
}

export function pickBestVoice(voices, lang, profileId = 'child') {
  if (!Array.isArray(voices) || !voices.length) return null;
  const targetLang = ((DATA[lang] && DATA[lang].speechLang) || 'ar-SA').toLowerCase();
  const matching = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(lang));
  if (!matching.length) return null;
  if (matching.length === 1) return matching[0];

  // Assign distinct OS voices across ['child', 'mother', 'father'] so switching
  // profiles always selects a genuinely different voice whenever the OS offers more than one.
  const order = ['child', 'mother', 'father'];
  const remaining = [...matching];
  const assigned = {};

  for (const pid of order) {
    const entry = getVoiceEntry(lang, pid);
    const patterns = (entry && entry.browserPatterns) || [];
    const pool = remaining.length ? remaining : matching;
    let best = pool[0];
    let bestScore = -1;
    for (const v of pool) {
      const s = scoreVoiceForProfile(v, targetLang, patterns);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    assigned[pid] = best;
    const idx = remaining.indexOf(best);
    if (idx !== -1) remaining.splice(idx, 1);
  }

  return assigned[profileId] || assigned.child || matching[0];
}

export class SoundEngine {
  constructor(voiceStore) {
    this.voiceStore = voiceStore;
    this.muted = false;
    this.voiceProfile = 'child'; // 'child' | 'mother' | 'father'
    this.preferredVoiceURI = '';
    this.ctx = null;
    this.cachedVoices = [];
    this.packStatus = new Map(); // url -> boolean (exists)
    this.activePackAudio = null;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const load = () => {
        this.cachedVoices = window.speechSynthesis.getVoices() || [];
      };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  setVoiceProfile(profile) {
    this.voiceProfile = ['child', 'mother', 'father'].includes(profile) ? profile : 'child';
  }

  setPreferredVoiceURI(uri) {
    this.preferredVoiceURI = uri || '';
  }

  getAvailableVoices(lang) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const fresh = window.speechSynthesis.getVoices();
      if (fresh && fresh.length) this.cachedVoices = fresh;
    }
    return this.cachedVoices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(lang));
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopPackAudio();
      this.voiceStore.stopPlayback();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }

  stopPackAudio() {
    if (this.activePackAudio) {
      try {
        this.activePackAudio.pause();
      } catch {
        // ignore
      }
      this.activePackAudio = null;
    }
  }

  getCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.22, delay = 0, vol = 0.1, type = 'sine', endFreq = null) {
    if (this.muted) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playTapChime() {
    this.playTone(523.25, 0.14, 0, 0.08);
    this.playTone(659.25, 0.18, 0.06, 0.07);
  }

  playTileClick() {
    this.playTone(587.33, 0.12, 0, 0.08, 'triangle');
  }

  playGentleNudge() {
    this.playTone(330, 0.14, 0, 0.06, 'sine', 290);
  }

  playCelebrationMelody() {
    this.playTone(523.25, 0.22, 0.00, 0.09);
    this.playTone(659.25, 0.22, 0.10, 0.09);
    this.playTone(783.99, 0.26, 0.20, 0.09);
    this.playTone(1046.5, 0.40, 0.32, 0.10);
  }

  playAnimalSfx(sfx) {
    if (this.muted || !sfx) return;
    switch (sfx) {
      case 'cat':
        this.playTone(620, 0.22, 0, 0.08, 'triangle', 840);
        this.playTone(840, 0.28, 0.18, 0.07, 'sine', 490);
        break;
      case 'duck':
        this.playTone(430, 0.12, 0, 0.08, 'sawtooth', 300);
        this.playTone(430, 0.14, 0.16, 0.08, 'sawtooth', 290);
        break;
      case 'bird':
        this.playTone(1180, 0.10, 0, 0.06, 'sine', 1620);
        this.playTone(1320, 0.12, 0.14, 0.06, 'sine', 1820);
        break;
      case 'frog':
        this.playTone(210, 0.12, 0, 0.08, 'triangle', 340);
        this.playTone(230, 0.14, 0.17, 0.08, 'triangle', 380);
        break;
      case 'elephant':
        this.playTone(320, 0.28, 0, 0.08, 'triangle', 680);
        break;
      case 'sheep':
        this.playTone(370, 0.14, 0, 0.07, 'triangle', 400);
        this.playTone(390, 0.22, 0.12, 0.07, 'triangle', 340);
        break;
      case 'cow':
        this.playTone(165, 0.42, 0, 0.09, 'triangle', 142);
        break;
      case 'dog':
        this.playTone(380, 0.10, 0, 0.08, 'triangle', 260);
        this.playTone(400, 0.11, 0.15, 0.08, 'triangle', 270);
        break;
      case 'lion':
        this.playTone(170, 0.34, 0, 0.08, 'sawtooth', 120);
        break;
      case 'bubble':
        this.playTone(420, 0.09, 0, 0.07, 'sine', 760);
        this.playTone(540, 0.10, 0.12, 0.07, 'sine', 960);
        break;
      case 'hop':
        this.playTone(390, 0.10, 0, 0.07, 'sine', 640);
        this.playTone(460, 0.12, 0.14, 0.07, 'sine', 740);
        break;
      case 'flutter':
        this.playTone(680, 0.10, 0, 0.05, 'sine', 820);
        this.playTone(760, 0.10, 0.10, 0.05, 'sine', 920);
        this.playTone(840, 0.12, 0.20, 0.05, 'sine', 1020);
        break;
      default:
        this.playTapChime();
    }
  }

  async tryPlayPackClip(clipKey, lang, onStart, onEnd) {
    if (typeof window === 'undefined' || !/^https?:/.test(window.location.protocol)) {
      return false;
    }
    if (!this.langPackReady) this.langPackReady = new Map();
    if (!this.langPackReady.has(lang)) {
      try {
        const res = await fetch(`./audio/${lang}/voice-script.json`);
        if (res.ok) {
          const manifest = await res.json();
          this.langPackReady.set(lang, Boolean(manifest && manifest.hasMp3Pack));
        } else {
          this.langPackReady.set(lang, false);
        }
      } catch {
        this.langPackReady.set(lang, false);
      }
    }
    if (!this.langPackReady.get(lang)) return false;

    const candidates = [
      `./audio/${lang}/${this.voiceProfile}/${clipKey}.mp3`,
      `./audio/${lang}/${clipKey}.mp3`
    ];

    let url = null;
    for (const candidate of candidates) {
      if (this.packStatus.get(candidate) === false) continue;
      if (this.packStatus.get(candidate) === true) {
        url = candidate;
        break;
      }
      try {
        const res = await fetch(candidate, { method: 'HEAD' });
        if (res.ok) {
          this.packStatus.set(candidate, true);
          url = candidate;
          break;
        }
        this.packStatus.set(candidate, false);
      } catch {
        this.packStatus.set(candidate, false);
      }
    }
    if (!url) return false;

    try {
      this.stopPackAudio();
      const audio = new Audio(url);
      this.activePackAudio = audio;
      if (onStart) onStart();
      audio.onended = () => {
        if (this.activePackAudio === audio) this.activePackAudio = null;
        if (onEnd) onEnd();
      };
      audio.onerror = () => {
        this.packStatus.set(url, false);
        if (this.activePackAudio === audio) this.activePackAudio = null;
        if (onEnd) onEnd();
      };
      await audio.play();
      return true;
    } catch {
      this.packStatus.set(url, false);
      return false;
    }
  }

  speakRaw(text, lang, onStart, onEnd) {
    if (this.muted) return;
    this.stopPackAudio();
    if (onStart) onStart();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        const targetLang = (DATA[lang] && DATA[lang].speechLang) || 'ar-SA';
        const entry = getVoiceEntry(lang, this.voiceProfile);
        utter.lang = targetLang;
        utter.rate = entry.rate;
        utter.pitch = entry.pitch;

        const available = this.getAvailableVoices(lang);
        const chosenVoice = (this.preferredVoiceURI && available.find((v) => v.voiceURI === this.preferredVoiceURI)) ||
          pickBestVoice(available, lang, this.voiceProfile);
        if (chosenVoice) utter.voice = chosenVoice;

        utter.onend = () => { if (onEnd) onEnd(); };
        utter.onerror = () => { if (onEnd) onEnd(); };
        window.speechSynthesis.speak(utter);
        setTimeout(() => { if (onEnd) onEnd(); }, 2600);
      } catch {
        if (onEnd) onEnd();
      }
    } else {
      setTimeout(() => { if (onEnd) onEnd(); }, 500);
    }
  }

  async speakPhraseKey(clipKey, fallbackText, lang, onStart, onEnd) {
    if (this.muted) return;
    const played = await this.tryPlayPackClip(clipKey, lang, onStart, onEnd);
    if (!played) {
      this.speakRaw(fallbackText, lang, onStart, onEnd);
    }
  }

  async speakItem(item, lang, onStart, onEnd, includeSfx = false) {
    if (this.muted || !item) return;
    if (includeSfx && item.sfx) {
      this.playAnimalSfx(item.sfx);
    }
    if (item.id && this.voiceStore.has(item.id)) {
      const played = await this.voiceStore.play(item.id, onStart, onEnd);
      if (played) return;
    }
    const delay = includeSfx && item.sfx ? 360 : 0;
    setTimeout(async () => {
      if (item.id) {
        const packPlayed = await this.tryPlayPackClip(item.id, lang, onStart, onEnd);
        if (packPlayed) return;
      }
      this.speakRaw(item.speak || item.word, lang, onStart, onEnd);
    }, delay);
  }
}
