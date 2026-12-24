// ============================================================================
// نور الصغار (Noor Kids) — Main Application Controller
// ============================================================================

import { DATA } from './data/curriculum.js';
import { VOICE_CATALOG, getVoiceEntry } from './data/voices.js';
import { buildColorSvg } from './art/illustrations.js';
import { VoiceRecorderStore } from './audio/voiceRecorder.js';
import { SoundEngine } from './audio/soundEngine.js';
import { RubMode } from './modes/rubMode.js';
import { TraceMode } from './modes/traceMode.js';
import { WordBuilderMode } from './modes/wordBuilderMode.js';
import { ParentCorner } from './parent/parentCorner.js';

const STORAGE_KEY = 'noor-kids-state-v1';

const AGE_ALLOWED_MODES = {
  toddler: ['discover', 'rub'],
  pre: ['discover', 'rub', 'trace'],
  kindy: ['discover', 'rub', 'trace', 'words']
};

function loadSavedState() {
  const defaults = {
    lang: 'ar',
    paper: 'warm',
    mode: 'discover',
    category: 'letters',
    index: 0,
    ageStage: 'kindy',
    timerMinutes: 0,
    crayon: '#CE7353',
    voiceProfile: 'child',
    voiceURI: '',
    muted: false,
    stats: { stars: 0, traced: 0, words: 0 }
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      timerMinutes: 0,
      stats: { ...defaults.stats, ...(parsed.stats || {}) }
    };
  } catch {
    return defaults;
  }
}

function saveState(state) {
  try {
    const { timerMinutes, ...persistable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
  } catch {
    // ignore storage restrictions
  }
}

export async function bootApp() {
  const state = loadSavedState();
  let completedCurrent = false;

  const voiceStore = new VoiceRecorderStore();
  await voiceStore.init();
  const soundEngine = new SoundEngine(voiceStore);
  soundEngine.setVoiceProfile(state.voiceProfile || 'child');
  soundEngine.setPreferredVoiceURI(state.voiceURI || '');
  soundEngine.setMuted(state.muted);

  const stageEl = document.getElementById('stage-box');
  const sparkleLayer = document.getElementById('sparkle-layer');
  const speakWaves = document.getElementById('speak-waves');

  const setSpeakingUI = (active) => {
    speakWaves.classList.toggle('speaking', active);
  };

  const getActiveList = () => {
    if (state.mode === 'trace') return DATA[state.lang].letters;
    if (state.mode === 'words') return DATA[state.lang].words;
    return DATA[state.lang][state.category] || DATA[state.lang].letters;
  };

  const getCurrentItem = () => {
    const list = getActiveList();
    if (!list.length) return null;
    return list[state.index % list.length];
  };

  const updateProgress = (pct) => {
    const clamped = Math.min(100, Math.max(0, Math.round(pct)));
    document.getElementById('progress-fill').style.width = `${clamped}%`;
    document.getElementById('progress-pct').textContent = `${clamped}%`;
  };

  const spawnSparkles = () => {
    const colors = ['#E6B34B', '#7AA882', '#DF8366', '#7BA8C4', '#D9A760'];
    const symbols = ['★', '✦', '●', '✿'];
    for (let i = 0; i < 16; i++) {
      const el = document.createElement('span');
      el.className = 'star-particle';
      el.textContent = symbols[i % symbols.length];
      el.style.color = colors[i % colors.length];
      el.style.fontWeight = '800';
      el.style.fontSize = `${14 + Math.random() * 14}px`;
      el.style.left = `${35 + Math.random() * 30}%`;
      el.style.top = `${35 + Math.random() * 30}%`;
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
      const dist = 65 + Math.random() * 85;
      el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 160}deg`);
      sparkleLayer.appendChild(el);
      setTimeout(() => el.remove(), 1100);
    }
  };

  let autoAdvanceTimer = null;
  const cancelAutoAdvance = () => {
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  };

  const scheduleAutoNext = (delayMs = 2300) => {
    cancelAutoAdvance();
    const expectedMode = state.mode;
    const expectedCat = state.category;
    const expectedLang = state.lang;
    autoAdvanceTimer = setTimeout(() => {
      autoAdvanceTimer = null;
      if (state.mode !== expectedMode || state.category !== expectedCat || state.lang !== expectedLang) return;
      const list = getActiveList();
      if (!list.length) return;
      state.index = (state.index + 1) % list.length;
      saveState(state);
      renderStage();
    }, delayMs);
  };

  const scheduleAutoRetry = (delayMs = 2100) => {
    cancelAutoAdvance();
    const expectedMode = state.mode;
    const expectedIndex = state.index;
    autoAdvanceTimer = setTimeout(() => {
      autoAdvanceTimer = null;
      if (state.mode !== expectedMode || state.index !== expectedIndex) return;
      completedCurrent = false;
      document.getElementById('celebrate-badge').classList.add('hidden');
      const item = getCurrentItem();
      if (item && state.mode === 'trace') {
        traceMode.load(item, state.lang);
      }
    }, delayMs);
  };

  const lastPraiseIdx = { great: -1, good: -1, retry: -1 };
  const pickNextPraise = (lang, tier) => {
    const cfg = DATA[lang] || DATA.ar;
    const pool = (cfg.praise && cfg.praise[tier]) || [
      tier === 'retry' ? cfg.ui.gradeRetry : tier === 'good' ? cfg.ui.gradeGood : cfg.ui.gradeGreat
    ];
    if (pool.length <= 1) return pool[0];
    const nextIdx = (lastPraiseIdx[tier] + 1) % pool.length;
    lastPraiseIdx[tier] = nextIdx;
    return pool[nextIdx];
  };

  const showFeedbackBadge = (text, tier, icon) => {
    const badge = document.getElementById('celebrate-badge');
    document.getElementById('lbl-bravo').textContent = text;
    const iconEl = document.getElementById('lbl-bravo-icon');
    if (iconEl) iconEl.textContent = icon;
    badge.classList.remove('hidden', 'tier-great', 'tier-good', 'tier-retry');
    badge.classList.add(`tier-${tier}`);
  };

  const awardCompletion = (kind, evaluation = { quality: 'great' }) => {
    if (completedCurrent) return;
    completedCurrent = true;
    const quality = (evaluation && evaluation.quality) || 'great';

    if (kind === 'trace' && quality === 'retry') {
      const retryText = pickNextPraise(state.lang, 'retry');
      showFeedbackBadge(retryText, 'retry', '↺');
      soundEngine.playGentleNudge();
      setTimeout(() => {
        soundEngine.speakRaw(retryText, state.lang, () => setSpeakingUI(true), () => setSpeakingUI(false));
      }, 220);
      scheduleAutoRetry(2100);
      return;
    }

    state.stats.stars += 1;
    if (kind === 'trace') state.stats.traced += 1;
    if (kind === 'words') state.stats.words += 1;
    saveState(state);

    const praiseTier = quality === 'good' ? 'good' : 'great';
    const praiseText = pickNextPraise(state.lang, praiseTier);
    const praiseIcon = praiseTier === 'good' ? '⭐' : '✨';
    document.getElementById('star-count').textContent = state.stats.stars;
    showFeedbackBadge(praiseText, praiseTier, praiseIcon);
    spawnSparkles();

    if (praiseTier === 'great') {
      soundEngine.playCelebrationMelody();
    } else {
      soundEngine.playTapChime();
    }

    const item = getCurrentItem();
    setTimeout(async () => {
      if (item && item.id && voiceStore.has(item.id)) {
        soundEngine.speakItem(item, state.lang, () => setSpeakingUI(true), () => setSpeakingUI(false), false);
      } else if (item) {
        soundEngine.speakRaw(`${praiseText}... ${item.speak || item.word}`, state.lang, () => setSpeakingUI(true), () => setSpeakingUI(false));
      } else {
        soundEngine.speakRaw(praiseText, state.lang, () => setSpeakingUI(true), () => setSpeakingUI(false));
      }
    }, 340);

    scheduleAutoNext(2400);
  };

  const speakCurrent = (withSfx = true) => {
    const item = getCurrentItem();
    if (!item) return;
    if (!withSfx || !item.sfx) soundEngine.playTapChime();
    soundEngine.speakItem(item, state.lang, () => setSpeakingUI(true), () => setSpeakingUI(false), withSfx);
  };

  // Instantiate interactive modes
  const rubMode = new RubMode({
    stageEl,
    colorLayerEl: document.getElementById('rub-color-layer'),
    canvasEl: document.getElementById('rub-canvas'),
    hintEl: document.getElementById('rub-hint-overlay'),
    onProgress: updateProgress,
    onComplete: () => awardCompletion('rub', { quality: 'great' })
  });

  let outsideHintTimer = null;
  const clearOutsideHint = () => {
    clearTimeout(outsideHintTimer);
    const hintEl = document.getElementById('stage-hint');
    if (hintEl.classList.contains('warn')) {
      hintEl.classList.remove('warn');
      if (state.mode === 'trace') {
        hintEl.textContent = DATA[state.lang].ui.hintTrace;
      }
    }
  };

  const traceMode = new TraceMode({
    stageEl,
    guideCanvas: document.getElementById('trace-guide-canvas'),
    drawCanvas: document.getElementById('trace-draw-canvas'),
    demoDotEl: document.getElementById('trace-demo-dot'),
    onProgress: (pct) => {
      if (pct > 0) clearOutsideHint();
      updateProgress(pct);
    },
    onComplete: (evaluation) => {
      clearOutsideHint();
      awardCompletion('trace', evaluation);
    },
    onOutside: () => {
      soundEngine.playGentleNudge();
      const hintEl = document.getElementById('stage-hint');
      const ui = DATA[state.lang].ui;
      hintEl.textContent = ui.hintTraceOutside || ui.hintTrace;
      hintEl.classList.add('warn');
      clearTimeout(outsideHintTimer);
      outsideHintTimer = setTimeout(clearOutsideHint, 1500);
    }
  });
  traceMode.setCrayon(state.crayon);

  const wordBuilderMode = new WordBuilderMode({
    artEl: document.getElementById('wb-art'),
    slotsEl: document.getElementById('wb-slots'),
    tilesEl: document.getElementById('wb-tiles'),
    soundEngine,
    onProgress: updateProgress,
    onComplete: () => awardCompletion('words', { quality: 'great' }),
    onSpeakArt: () => speakCurrent(false)
  });

  const renderStage = () => {
    cancelAutoAdvance();
    clearOutsideHint();
    const cfg = DATA[state.lang];
    const list = getActiveList();
    if (state.index >= list.length) state.index = 0;
    const item = list[state.index];
    completedCurrent = false;

    const badge = document.getElementById('celebrate-badge');
    badge.classList.add('hidden');
    badge.classList.remove('tier-great', 'tier-good', 'tier-retry');
    document.getElementById('item-counter').textContent = `${state.index + 1} / ${list.length}`;

    const isLetterCard = (state.mode === 'trace' || (state.mode !== 'words' && state.category === 'letters')) && Boolean(item.glyph);
    document.getElementById('current-label').textContent = isLetterCard
      ? `${item.glyph}  —  ${item.word}`
      : item.word;

    const voiceTag = document.getElementById('parent-voice-tag');
    voiceTag.textContent = cfg.ui.recSavedBadge;
    voiceTag.classList.toggle('hidden', !(item.id && voiceStore.has(item.id)));

    document.getElementById('view-discover').classList.toggle('hidden', state.mode !== 'discover');
    document.getElementById('view-rub').classList.toggle('hidden', state.mode !== 'rub');
    document.getElementById('view-trace').classList.toggle('hidden', state.mode !== 'trace');
    document.getElementById('view-words').classList.toggle('hidden', state.mode !== 'words');

    const hintEl = document.getElementById('stage-hint');
    const progressWrap = document.getElementById('progress-wrap');
    const resetBtn = document.getElementById('btn-reset');
    const demoBtn = document.getElementById('btn-trace-demo');
    const crayonBar = document.getElementById('crayon-bar');

    progressWrap.classList.toggle('hidden', state.mode === 'discover');
    resetBtn.classList.toggle('hidden', state.mode === 'discover');
    demoBtn.classList.toggle('hidden', state.mode !== 'trace');
    crayonBar.classList.toggle('hidden', state.mode !== 'trace');

    if (state.mode === 'discover') {
      hintEl.textContent = cfg.ui.hintDiscover;
      document.getElementById('discover-art').innerHTML = buildColorSvg(item, state.category === 'letters');
    } else if (state.mode === 'rub') {
      hintEl.textContent = cfg.ui.hintRub;
      requestAnimationFrame(() => rubMode.load(item, state.category === 'letters', state.paper));
    } else if (state.mode === 'trace') {
      hintEl.textContent = cfg.ui.hintTrace;
      requestAnimationFrame(() => traceMode.load(item, state.lang));
    } else if (state.mode === 'words') {
      hintEl.textContent = cfg.ui.hintWords;
      wordBuilderMode.load(item, state.lang);
    }

    // Quick navigation strip
    const strip = document.getElementById('quick-strip');
    strip.innerHTML = '';
    list.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `strip-chip${idx === state.index ? ' active' : ''}`;
      btn.textContent = entry.glyph ? entry.glyph : entry.word;
      if (entry.id && voiceStore.has(entry.id)) {
        const dot = document.createElement('span');
        dot.className = 'rec-dot';
        btn.appendChild(dot);
      }
      btn.addEventListener('click', () => {
        state.index = idx;
        soundEngine.playTone(440, 0.08, 0, 0.05);
        saveState(state);
        renderStage();
      });
      strip.appendChild(btn);
    });
  };

  const renderAll = () => {
    const cfg = DATA[state.lang];
    const ui = cfg.ui;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = cfg.dir;
    document.title = `${ui.title} — ${ui.subtitle}`;
    document.body.setAttribute('data-paper', state.paper);

    // Ensure current mode is permitted for chosen age stage
    const allowedModes = AGE_ALLOWED_MODES[state.ageStage] || AGE_ALLOWED_MODES.kindy;
    if (!allowedModes.includes(state.mode)) {
      state.mode = allowedModes[0];
    }

    document.getElementById('app-title').textContent = ui.title;
    document.getElementById('app-subtitle').textContent = ui.subtitle;
    document.getElementById('star-count').textContent = state.stats.stars;
    document.getElementById('lbl-mode-discover').textContent = ui.modeDiscover;
    document.getElementById('lbl-mode-rub').textContent = ui.modeRub;
    document.getElementById('lbl-mode-trace').textContent = ui.modeTrace;
    document.getElementById('lbl-mode-words').textContent = ui.modeWords;
    document.getElementById('lbl-cat-letters').textContent = ui.catLetters;
    document.getElementById('lbl-cat-animals').textContent = ui.catAnimals;
    document.getElementById('lbl-cat-objects').textContent = ui.catObjects;
    document.getElementById('lbl-cat-vegetables').textContent = ui.catVegetables;
    document.getElementById('lbl-cat-fruits').textContent = ui.catFruits;
    document.getElementById('lbl-cat-transport').textContent = ui.catTransport;
    document.getElementById('lbl-cat-galaxy').textContent = ui.catGalaxy;
    document.getElementById('lbl-rub-hint').textContent = ui.rubFinger;
    document.getElementById('lbl-bravo').textContent = ui.bravo;
    document.getElementById('lbl-reset').textContent = ui.reset;
    document.getElementById('lbl-trace-demo').textContent = ui.showStroke;
    document.getElementById('lbl-crayon').textContent = ui.crayon;
    document.getElementById('lbl-parent-btn').textContent = ui.parentBtn;
    document.getElementById('btn-parent-open').title = ui.parentHoldHint;
    document.getElementById('lbl-winddown-title').textContent = ui.winddownTitle;
    document.getElementById('lbl-winddown-msg').textContent = ui.winddownMsg;
    document.getElementById('lbl-winddown-unlock').textContent = ui.winddownUnlock;

    // Direction-aware arrows
    const isRtl = cfg.dir === 'rtl';
    document.getElementById('icon-prev').innerHTML = isRtl
      ? '<polyline points="9 18 15 12 9 6"></polyline>'
      : '<polyline points="15 18 9 12 15 6"></polyline>';
    document.getElementById('icon-next').innerHTML = isRtl
      ? '<polyline points="15 18 9 12 15 6"></polyline>'
      : '<polyline points="9 18 15 12 9 6"></polyline>';

    // Highlight active pills
    document.querySelectorAll('[data-paper-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-paper-btn') === state.paper);
    });
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === state.lang);
    });
    document.querySelectorAll('[data-mode-btn]').forEach((btn) => {
      const m = btn.getAttribute('data-mode-btn');
      btn.classList.toggle('active', m === state.mode);
      btn.classList.toggle('hidden-by-age', !allowedModes.includes(m));
    });
    const modeTabs = document.getElementById('mode-tabs');
    modeTabs.style.gridTemplateColumns = `repeat(${allowedModes.length}, 1fr)`;

    document.getElementById('category-row').classList.toggle('hidden', state.mode === 'trace' || state.mode === 'words');
    document.querySelectorAll('[data-cat-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cat-btn') === state.category);
    });
    document.querySelectorAll('[data-crayon]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-crayon') === state.crayon);
    });
    document.getElementById('mute-icon-on').classList.toggle('hidden', state.muted);
    document.getElementById('mute-icon-off').classList.toggle('hidden', !state.muted);

    // Sync quick voice switcher badge & tooltip beside Mute
    const voicesForLang = VOICE_CATALOG[state.lang] || VOICE_CATALOG.ar;
    const activeVoice = getVoiceEntry(state.lang, state.voiceProfile);
    const vIdx = Math.max(0, voicesForLang.findIndex((v) => v.id === activeVoice.id));
    const badgeNum = state.lang === 'ar' ? ['١', '٢', '٣'][vIdx] : String(vIdx + 1);
    const cycleBtn = document.getElementById('btn-voice-cycle');
    const cycleBadge = document.getElementById('voice-cycle-badge');
    if (cycleBadge) cycleBadge.textContent = badgeNum;
    if (cycleBtn) cycleBtn.title = `${activeVoice.name} (${activeVoice.role})`;

    renderStage();
  };

  // Full-Screen Child Focus Mode helpers
  let isFocusMode = false;
  const focusExitBtn = document.getElementById('btn-focus-exit');

  const enterFocusMode = () => {
    if (isFocusMode) return;
    isFocusMode = true;
    document.body.classList.add('focus-mode');
    if (focusExitBtn) focusExitBtn.classList.remove('hidden');
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    requestAnimationFrame(() => renderStage());
  };

  const exitFocusMode = () => {
    if (!isFocusMode) return;
    isFocusMode = false;
    document.body.classList.remove('focus-mode');
    if (focusExitBtn) focusExitBtn.classList.add('hidden');
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    requestAnimationFrame(() => renderStage());
  };

  if (focusExitBtn) {
    focusExitBtn.addEventListener('click', () => exitFocusMode());
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isFocusMode) exitFocusMode();
  });

  // Gentle voice-switch toast
  let voiceToastTimer = null;
  const showVoiceToast = (label) => {
    const toast = document.getElementById('voice-toast');
    if (!toast) return;
    toast.textContent = label;
    toast.classList.remove('hidden');
    clearTimeout(voiceToastTimer);
    voiceToastTimer = setTimeout(() => toast.classList.add('hidden'), 1900);
  };

  // Parent Corner controller
  new ParentCorner({
    state,
    voiceStore,
    soundEngine,
    onConfigChanged: () => {
      saveState(state);
      renderAll();
    },
    onResetProgress: () => {
      state.stats = { stars: 0, traced: 0, words: 0 };
      saveState(state);
      renderAll();
    }
  });

  // Bind UI controls
  document.querySelectorAll('[data-paper-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paper = btn.getAttribute('data-paper-btn');
      saveState(state);
      renderAll();
    });
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.getAttribute('data-lang-btn');
      state.index = 0;
      saveState(state);
      renderAll();
    });
  });

  document.querySelectorAll('[data-mode-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.getAttribute('data-mode-btn');
      state.index = 0;
      saveState(state);
      renderAll();
      enterFocusMode();
    });
  });

  document.querySelectorAll('[data-cat-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-cat-btn');
      state.index = 0;
      saveState(state);
      renderAll();
    });
  });

  document.querySelectorAll('[data-crayon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.crayon = btn.getAttribute('data-crayon');
      traceMode.setCrayon(state.crayon);
      saveState(state);
      document.querySelectorAll('[data-crayon]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-crayon') === state.crayon);
      });
    });
  });

  document.getElementById('btn-mute').addEventListener('click', () => {
    state.muted = !state.muted;
    soundEngine.setMuted(state.muted);
    saveState(state);
    document.getElementById('mute-icon-on').classList.toggle('hidden', state.muted);
    document.getElementById('mute-icon-off').classList.toggle('hidden', !state.muted);
  });

  // Quick 3-Voice Switcher right next to Mute
  const voiceCycleBtn = document.getElementById('btn-voice-cycle');
  if (voiceCycleBtn) {
    voiceCycleBtn.addEventListener('click', () => {
      const order = ['child', 'mother', 'father'];
      const curIdx = order.indexOf(state.voiceProfile);
      const nextProfile = order[(curIdx + 1) % order.length];
      state.voiceProfile = nextProfile;
      state.voiceURI = '';
      soundEngine.setVoiceProfile(nextProfile);
      soundEngine.setPreferredVoiceURI('');
      saveState(state);
      renderAll();
      const entry = getVoiceEntry(state.lang, nextProfile);
      showVoiceToast(`${entry.name} — ${entry.role}`);
      if (Array.isArray(entry.chime) && entry.chime.length >= 2) {
        soundEngine.playTone(entry.chime[0], 0.14, 0, 0.08);
        soundEngine.playTone(entry.chime[1], 0.18, 0.07, 0.08);
      } else {
        soundEngine.playTapChime();
      }
      const sample = state.lang === 'ar'
        ? `مَرْحَبًا، أَنَا ${entry.name}`
        : state.lang === 'fr'
          ? `Bonjour, je suis ${entry.name}`
          : state.lang === 'de'
            ? `Hallo, ich bin ${entry.name}`
            : `Hello, I am ${entry.name}`;
      soundEngine.speakRaw(sample, state.lang);
    });
  }

  const triggerDiscoverComplete = () => {
    const el = document.getElementById('discover-art');
    el.classList.add('pop');
    setTimeout(() => el.classList.remove('pop'), 220);
    speakCurrent(true);
    if (!completedCurrent) {
      completedCurrent = true;
      state.stats.stars += 1;
      saveState(state);
      document.getElementById('star-count').textContent = state.stats.stars;
      showFeedbackBadge(pickNextPraise(state.lang, 'great'), 'great', '✨');
      spawnSparkles();
    }
    scheduleAutoNext(2300);
  };

  document.getElementById('discover-art').addEventListener('click', triggerDiscoverComplete);

  document.getElementById('btn-speak').addEventListener('click', () => {
    if (state.mode === 'discover') {
      triggerDiscoverComplete();
    } else {
      speakCurrent(true);
    }
  });

  document.getElementById('btn-prev').addEventListener('click', () => {
    const list = getActiveList();
    state.index = (state.index - 1 + list.length) % list.length;
    soundEngine.playTone(440, 0.08, 0, 0.05);
    saveState(state);
    renderStage();
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    const list = getActiveList();
    state.index = (state.index + 1) % list.length;
    soundEngine.playTone(440, 0.08, 0, 0.05);
    saveState(state);
    renderStage();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    cancelAutoAdvance();
    clearOutsideHint();
    completedCurrent = false;
    const badge = document.getElementById('celebrate-badge');
    badge.classList.add('hidden');
    badge.classList.remove('tier-great', 'tier-good', 'tier-retry');
    const item = getCurrentItem();
    if (state.mode === 'rub') rubMode.load(item, state.category === 'letters', state.paper);
    else if (state.mode === 'trace') traceMode.load(item, state.lang);
    else if (state.mode === 'words') wordBuilderMode.load(item, state.lang);
  });

  document.getElementById('btn-trace-demo').addEventListener('click', () => {
    traceMode.playStrokeDemo();
  });

  // Gentle resize & tablet orientationchange handling
  let resizeTimer = null;
  let lastStageWidth = 0;
  const handleStageResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const rect = stageEl.getBoundingClientRect();
      const curW = Math.round(rect.width);
      if (!curW || curW === lastStageWidth) return;
      lastStageWidth = curW;
      const item = getCurrentItem();
      if (!item || completedCurrent) return;
      if (state.mode === 'rub') rubMode.load(item, state.category === 'letters', state.paper);
      if (state.mode === 'trace') traceMode.load(item, state.lang);
    }, 180);
  };

  window.addEventListener('resize', handleStageResize);
  window.addEventListener('orientationchange', handleStageResize);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(handleStageResize);
    ro.observe(stageEl);
  }

  // Native PWA Install on Tablet / Phone (Android Chrome + iPad Safari guidance)
  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  const installGuide = document.getElementById('lbl-install-guide');
  const installSection = document.getElementById('install-section');
  const isStandalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  if (isStandalone && installSection) {
    installSection.classList.add('hidden');
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installSection) installSection.classList.remove('hidden');
  });

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        try {
          await deferredInstallPrompt.userChoice;
        } catch {
          // ignore
        }
        deferredInstallPrompt = null;
        return;
      }
      if (installGuide) {
        installGuide.textContent = state.lang === 'ar'
          ? 'على iPad / iPhone (Safari): اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية». على Android (Chrome): اضغط ⋮ ثم «تثبيت التطبيق».'
          : state.lang === 'fr'
            ? 'Sur iPad/iPhone (Safari) : Partager ⬆️ → « Sur l’écran d’accueil ». Sur Android (Chrome) : ⋮ → « Installer l’application ».'
            : state.lang === 'de'
              ? 'Auf iPad/iPhone (Safari): Teilen ⬆️ → „Zum Home-Bildschirm“. Auf Android (Chrome): ⋮ → „App installieren“.'
              : 'On iPad/iPhone (Safari): Share ⬆️ → “Add to Home Screen”. On Android (Chrome): ⋮ → “Install app”.';
      }
    });
  }

  // Register Service Worker when hosted over HTTP/HTTPS
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  renderAll();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
}
