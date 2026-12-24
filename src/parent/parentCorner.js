// ============================================================================
// Parent Corner & Calm Screen-Time Timer
// Protected by a gentle 1.2-second hold gesture so toddlers don't open it
// accidentally while exploring the screen.
// ============================================================================

import { DATA } from '../data/curriculum.js';
import { VOICE_CATALOG } from '../data/voices.js';

export function bindHoldGesture(btnEl, progressEl, durationMs, onUnlock) {
  let start = 0;
  let rafId = null;

  const cancel = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    start = 0;
    if (progressEl) progressEl.style.transform = 'scaleX(0)';
  };

  const tick = (now) => {
    const pct = Math.min(1, (now - start) / durationMs);
    if (progressEl) progressEl.style.transform = `scaleX(${pct})`;
    if (pct >= 1) {
      cancel();
      onUnlock();
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  btnEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    start = performance.now();
    rafId = requestAnimationFrame(tick);
  });
  btnEl.addEventListener('pointerup', cancel);
  btnEl.addEventListener('pointerleave', cancel);
  btnEl.addEventListener('pointercancel', cancel);
}

export class ParentCorner {
  constructor({ state, voiceStore, soundEngine, onConfigChanged, onResetProgress }) {
    this.state = state;
    this.voiceStore = voiceStore;
    this.soundEngine = soundEngine;
    this.onConfigChanged = onConfigChanged;
    this.onResetProgress = onResetProgress;

    this.modalEl = document.getElementById('parent-modal');
    this.winddownEl = document.getElementById('winddown-overlay');
    this.voiceSelectEl = document.getElementById('voice-item-select');
    this.recToggleBtn = document.getElementById('btn-rec-toggle');
    this.recPlayBtn = document.getElementById('btn-rec-play');
    this.recDeleteBtn = document.getElementById('btn-rec-delete');
    this.recStatusEl = document.getElementById('rec-status');
    this.timerBadgeEl = document.getElementById('timer-pill');
    this.timerTextEl = document.getElementById('timer-remaining');

    this.isRecording = false;
    this.timerInterval = null;
    this.timerEndAt = null;

    this.bindUI();
  }

  bindUI() {
    // Hold-to-open parent button
    bindHoldGesture(
      document.getElementById('btn-parent-open'),
      document.getElementById('parent-hold-bg'),
      1100,
      () => this.open()
    );

    // Hold-to-unlock winddown screen
    bindHoldGesture(
      document.getElementById('btn-winddown-unlock'),
      document.getElementById('winddown-hold-bg'),
      1100,
      () => {
        this.winddownEl.classList.add('hidden');
        this.setTimerMinutes(0);
      }
    );

    document.getElementById('btn-parent-close').addEventListener('click', () => this.close());
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.close();
    });

    // Age stage buttons
    document.querySelectorAll('[data-age-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.ageStage = btn.getAttribute('data-age-stage');
        this.onConfigChanged();
        this.renderModalState();
      });
    });

    // Timer presets
    document.querySelectorAll('[data-timer-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mins = Number(btn.getAttribute('data-timer-min')) || 0;
        this.setTimerMinutes(mins);
        this.renderModalState();
      });
    });

    // Reset progress
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      this.onResetProgress();
      this.renderModalState();
    });

    // Voice tone profile presets (child / mother / father)
    document.querySelectorAll('[data-voice-profile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.voiceProfile = btn.getAttribute('data-voice-profile');
        this.state.voiceURI = '';
        this.soundEngine.setVoiceProfile(this.state.voiceProfile);
        this.soundEngine.setPreferredVoiceURI('');
        this.onConfigChanged();
        this.renderModalState();
      });
    });

    const voiceEngineSelect = document.getElementById('voice-engine-select');
    if (voiceEngineSelect) {
      voiceEngineSelect.addEventListener('change', () => {
        this.state.voiceURI = voiceEngineSelect.value;
        this.soundEngine.setPreferredVoiceURI(this.state.voiceURI);
        this.onConfigChanged();
      });
    }

    const previewBtn = document.getElementById('btn-voice-preview');
    if (previewBtn) {
      previewBtn.addEventListener('click', () => {
        const sample = this.state.lang === 'ar'
          ? 'مَرْحَبًا! أَلِف... أَرْنَب... رَائِع!'
          : this.state.lang === 'fr'
            ? 'Bonjour ! A... Abeille... Magnifique !'
            : this.state.lang === 'de'
              ? 'Hallo! A... Apfel... Wunderbar!'
              : 'Hello! A... Apple... Wonderful!';
        this.soundEngine.speakRaw(sample, this.state.lang);
      });
    }

    // Voice recorder controls
    this.voiceSelectEl.addEventListener('change', () => this.updateVoiceButtons());
    this.recToggleBtn.addEventListener('click', () => this.handleRecordToggle());
    this.recPlayBtn.addEventListener('click', () => this.handleRecordPlay());
    this.recDeleteBtn.addEventListener('click', () => this.handleRecordDelete());
  }

  open() {
    this.populateVoiceSelect();
    this.renderModalState();
    this.modalEl.classList.remove('hidden');
  }

  close() {
    if (this.isRecording) {
      this.handleRecordToggle();
    }
    this.modalEl.classList.add('hidden');
  }

  setTimerMinutes(mins) {
    this.state.timerMinutes = mins;
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    if (mins <= 0) {
      this.timerEndAt = null;
      this.timerBadgeEl.classList.add('hidden');
      return;
    }

    this.timerEndAt = Date.now() + mins * 60 * 1000;
    this.timerBadgeEl.classList.remove('hidden');
    const updateTick = () => {
      const remainMs = Math.max(0, this.timerEndAt - Date.now());
      const totalSec = Math.ceil(remainMs / 1000);
      const m = Math.floor(totalSec / 60);
      const s = String(totalSec % 60).padStart(2, '0');
      this.timerTextEl.textContent = `${m}:${s}`;
      if (remainMs <= 0) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
        this.close();
        this.soundEngine.playTone(392, 0.4, 0, 0.08);
        this.soundEngine.playTone(329.63, 0.5, 0.35, 0.08);
        this.winddownEl.classList.remove('hidden');
      }
    };
    updateTick();
    this.timerInterval = setInterval(updateTick, 1000);
  }

  populateVoiceSelect() {
    const langData = DATA[this.state.lang];
    const currentVal = this.voiceSelectEl.value;
    this.voiceSelectEl.innerHTML = '';

    const groups = [
      { label: langData.ui.catLetters, list: langData.letters },
      { label: langData.ui.catAnimals, list: langData.animals },
      { label: langData.ui.catObjects, list: langData.objects },
      { label: langData.ui.catVegetables, list: langData.vegetables },
      { label: langData.ui.catFruits, list: langData.fruits },
      { label: langData.ui.catTransport, list: langData.transport },
      { label: langData.ui.catGalaxy, list: langData.galaxy },
      { label: langData.ui.modeWords, list: langData.words }
    ];

    groups.forEach((grp) => {
      const optGroup = document.createElement('optgroup');
      optGroup.label = grp.label;
      grp.list.forEach((item) => {
        const opt = document.createElement('option');
        opt.value = item.id;
        const mark = this.voiceStore.has(item.id) ? ' ●' : '';
        opt.textContent = item.glyph ? `${item.glyph} — ${item.word}${mark}` : `${item.word}${mark}`;
        optGroup.appendChild(opt);
      });
      this.voiceSelectEl.appendChild(optGroup);
    });

    if (currentVal) {
      const exists = Array.from(this.voiceSelectEl.options).some((o) => o.value === currentVal);
      if (exists) this.voiceSelectEl.value = currentVal;
    }
    this.updateVoiceButtons();
  }

  updateVoiceButtons() {
    const ui = DATA[this.state.lang].ui;
    const id = this.voiceSelectEl.value;
    const hasRec = this.voiceStore.has(id);

    this.recToggleBtn.textContent = this.isRecording ? ui.recStop : ui.recStart;
    this.recToggleBtn.classList.toggle('recording', this.isRecording);
    this.recPlayBtn.disabled = !hasRec || this.isRecording;
    this.recDeleteBtn.disabled = !hasRec || this.isRecording;
    this.recPlayBtn.style.opacity = this.recPlayBtn.disabled ? '0.45' : '1';
    this.recDeleteBtn.style.opacity = this.recDeleteBtn.disabled ? '0.45' : '1';
  }

  async handleRecordToggle() {
    const ui = DATA[this.state.lang].ui;
    const id = this.voiceSelectEl.value;
    if (!id) return;

    if (!this.isRecording) {
      try {
        await this.voiceStore.startRecording();
        this.isRecording = true;
        this.recStatusEl.textContent = ui.recStatusRecording;
        this.updateVoiceButtons();
      } catch {
        this.recStatusEl.textContent = ui.recStatusUnsupported;
      }
    } else {
      try {
        await this.voiceStore.stopRecording(id);
        this.isRecording = false;
        this.recStatusEl.textContent = ui.recStatusSaved;
        this.populateVoiceSelect();
        this.voiceSelectEl.value = id;
        this.updateVoiceButtons();
        this.onConfigChanged();
      } catch {
        this.isRecording = false;
        this.recStatusEl.textContent = ui.recStatusUnsupported;
        this.updateVoiceButtons();
      }
    }
  }

  async handleRecordPlay() {
    const id = this.voiceSelectEl.value;
    if (id) await this.voiceStore.play(id);
  }

  async handleRecordDelete() {
    const ui = DATA[this.state.lang].ui;
    const id = this.voiceSelectEl.value;
    if (!id) return;
    await this.voiceStore.remove(id);
    this.recStatusEl.textContent = ui.recStatusIdle;
    this.populateVoiceSelect();
    this.voiceSelectEl.value = id;
    this.updateVoiceButtons();
    this.onConfigChanged();
  }

  renderModalState() {
    const ui = DATA[this.state.lang].ui;
    document.getElementById('lbl-parent-title').textContent = ui.parentTitle;
    document.getElementById('lbl-parent-age-title').textContent = ui.parentAgeTitle;
    document.getElementById('lbl-parent-age-desc').textContent = ui.parentAgeDesc;
    document.getElementById('lbl-age-toddler').textContent = ui.ageToddler;
    document.getElementById('lbl-age-pre').textContent = ui.agePre;
    document.getElementById('lbl-age-kindy').textContent = ui.ageKindy;
    document.getElementById('lbl-timer-title').textContent = ui.parentTimerTitle;
    document.getElementById('lbl-timer-desc').textContent = ui.parentTimerDesc;
    document.getElementById('lbl-timer-off').textContent = ui.timerOff;
    document.querySelectorAll('[data-timer-label]').forEach((el) => {
      const m = el.getAttribute('data-timer-label');
      el.textContent = `${m} ${ui.timerMin}`;
    });
    document.getElementById('lbl-voice-title').textContent = ui.parentVoiceTitle;
    document.getElementById('lbl-voice-desc').textContent = ui.parentVoiceDesc;
    const isAr = this.state.lang === 'ar';
    const isDe = this.state.lang === 'de';
    const isFr = this.state.lang === 'fr';
    const langVoices = VOICE_CATALOG[this.state.lang] || VOICE_CATALOG.ar;
    langVoices.forEach((v) => {
      const btn = document.getElementById(`lbl-voice-${v.id}`);
      if (btn) btn.textContent = `${v.name} (${v.role})`;
    });
    const previewBtn = document.getElementById('btn-voice-preview');
    if (previewBtn) previewBtn.textContent = isAr ? 'جرّب الصوت' : isFr ? 'Écouter' : isDe ? 'Testen' : 'Preview';
    const activeProfile = ['child', 'mother', 'father'].includes(this.state.voiceProfile)
      ? this.state.voiceProfile
      : 'child';
    document.querySelectorAll('[data-voice-profile]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-voice-profile') === activeProfile);
    });

    const engineSel = document.getElementById('voice-engine-select');
    if (engineSel) {
      const voices = this.soundEngine.getAvailableVoices(this.state.lang);
      engineSel.innerHTML = '';
      const autoOpt = document.createElement('option');
      autoOpt.value = '';
      autoOpt.textContent = isAr
        ? 'اختيار تلقائي (أوضح صوت عربي متاح / حزمة MP3)'
        : isFr
          ? 'Automatique (voix la plus claire / pack MP3)'
          : isDe
            ? 'Automatisch (klarste Stimme / MP3-Paket)'
            : 'Automatic (clearest voice / MP3 pack)';
      engineSel.appendChild(autoOpt);
      voices.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
        engineSel.appendChild(opt);
      });
      engineSel.value = this.state.voiceURI || '';
    }

    document.getElementById('btn-rec-play').textContent = ui.recPlay;
    document.getElementById('btn-rec-delete').textContent = ui.recDelete;
    document.getElementById('lbl-stats-title').textContent = ui.statsTitle;
    document.getElementById('lbl-stat-stars').textContent = ui.statStars;
    document.getElementById('lbl-stat-traced').textContent = ui.statTraced;
    document.getElementById('lbl-stat-words').textContent = ui.statWords;
    document.getElementById('btn-reset-progress').textContent = ui.resetProgress;
    document.getElementById('btn-parent-close').textContent = ui.close;

    if (!this.isRecording && !this.recStatusEl.textContent) {
      this.recStatusEl.textContent = ui.recStatusIdle;
    }

    document.querySelectorAll('[data-age-stage]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-age-stage') === this.state.ageStage);
    });
    document.querySelectorAll('[data-timer-min]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-timer-min')) === this.state.timerMinutes);
    });

    document.getElementById('stat-stars-val').textContent = this.state.stats.stars;
    document.getElementById('stat-traced-val').textContent = this.state.stats.traced;
    document.getElementById('stat-words-val').textContent = this.state.stats.words;

    this.updateVoiceButtons();
  }
}
