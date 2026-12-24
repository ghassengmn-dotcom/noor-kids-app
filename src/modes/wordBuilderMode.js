// ============================================================================
// Mode 4: Montessori Word Builder (Ages 5–6)
// Child taps wooden letter tiles in order to build short Arabic/German/English
// words with gentle audio feedback and zero harsh error buzzers.
// ============================================================================

import { buildColorSvg } from '../art/illustrations.js';

export class WordBuilderMode {
  constructor({ artEl, slotsEl, tilesEl, soundEngine, onProgress, onComplete, onSpeakArt }) {
    this.artEl = artEl;
    this.slotsEl = slotsEl;
    this.tilesEl = tilesEl;
    this.soundEngine = soundEngine;
    this.onProgress = onProgress;
    this.onComplete = onComplete;
    this.onSpeakArt = onSpeakArt;

    this.item = null;
    this.lang = 'ar';
    this.filledIndex = 0;
    this.completed = false;

    this.artEl.addEventListener('click', () => {
      if (this.onSpeakArt) this.onSpeakArt();
    });
  }

  shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  load(item, lang) {
    this.item = item;
    this.lang = lang;
    this.filledIndex = 0;
    this.completed = false;
    this.onProgress(0);

    this.artEl.innerHTML = buildColorSvg(item, false);
    this.renderSlots();

    const pool = this.shuffle([
      ...item.parts.map((ch, idx) => ({ ch, key: `p-${idx}` })),
      ...(item.distractors || []).map((ch, idx) => ({ ch, key: `d-${idx}` }))
    ]);

    this.tilesEl.innerHTML = '';
    pool.forEach((tile) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wb-tile';
      btn.textContent = tile.ch;
      btn.addEventListener('click', () => this.handleTileTap(tile.ch, btn));
      this.tilesEl.appendChild(btn);
    });
  }

  renderSlots() {
    this.slotsEl.innerHTML = '';
    this.item.parts.forEach((ch, idx) => {
      const slot = document.createElement('div');
      slot.className = 'wb-slot';
      if (idx < this.filledIndex) {
        slot.classList.add('filled');
        slot.textContent = ch;
      } else if (idx === this.filledIndex) {
        slot.classList.add('next-active');
      }
      this.slotsEl.appendChild(slot);
    });
  }

  handleTileTap(ch, btnEl) {
    if (this.completed) return;
    const expected = this.item.parts[this.filledIndex];
    if (ch === expected) {
      btnEl.classList.add('used');
      this.filledIndex++;
      this.soundEngine.playTileClick();
      this.renderSlots();

      const pct = (this.filledIndex / this.item.parts.length) * 100;
      this.onProgress(pct);

      if (this.filledIndex >= this.item.parts.length) {
        this.completed = true;
        this.onComplete();
      }
    } else {
      this.soundEngine.playGentleNudge();
      btnEl.classList.remove('gentle-nudge');
      void btnEl.offsetWidth;
      btnEl.classList.add('gentle-nudge');
    }
  }
}
