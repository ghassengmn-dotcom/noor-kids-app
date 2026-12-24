// ============================================================================
// Mode 2: Rub-to-Reveal Coloring Engine
// Renders an uncolored coloring-book sketch on top of the full-color SVG.
// Erases smoothly as the child rubs with their finger, using a zero-taint
// interpolated grid coverage tracker.
// ============================================================================

import { buildColorSvg, buildSketchSvgDataUrl } from '../art/illustrations.js';
import { PAPER_HEX } from '../data/curriculum.js';

export class RubMode {
  constructor({ stageEl, colorLayerEl, canvasEl, hintEl, onProgress, onComplete }) {
    this.stageEl = stageEl;
    this.colorLayerEl = colorLayerEl;
    this.canvasEl = canvasEl;
    this.hintEl = hintEl;
    this.onProgress = onProgress;
    this.onComplete = onComplete;

    this.ctx = null;
    this.drawing = false;
    this.lastPt = null;
    this.gridSize = 20;
    this.cells = [];
    this.targetCells = [];
    this.revealedCount = 0;
    this.hasTouched = false;
    this.completed = false;
    this.activeToken = 0;

    this.bindEvents();
  }

  bindEvents() {
    const getPos = (e) => {
      const rect = this.canvasEl.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.canvasEl.addEventListener('pointerdown', (e) => {
      if (this.completed) return;
      this.canvasEl.setPointerCapture(e.pointerId);
      this.drawing = true;
      const pt = getPos(e);
      this.rubAt(pt.x, pt.y, null);
      this.lastPt = pt;
    });

    this.canvasEl.addEventListener('pointermove', (e) => {
      if (!this.drawing || this.completed) return;
      const pt = getPos(e);
      this.rubAt(pt.x, pt.y, this.lastPt);
      this.lastPt = pt;
    });

    const end = () => {
      this.drawing = false;
      this.lastPt = null;
    };
    this.canvasEl.addEventListener('pointerup', end);
    this.canvasEl.addEventListener('pointercancel', end);
  }

  load(item, isLetterCard, paperTheme) {
    this.completed = false;
    this.hasTouched = false;
    this.drawing = false;
    this.lastPt = null;
    this.activeToken++;
    const token = this.activeToken;

    this.colorLayerEl.innerHTML = buildColorSvg(item, isLetterCard);
    this.hintEl.classList.remove('hidden');

    const rect = this.stageEl.getBoundingClientRect();
    const size = Math.max(240, Math.round(rect.width));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvasEl.width = size * dpr;
    this.canvasEl.height = size * dpr;
    this.canvasEl.classList.remove('fade-out-mask');
    this.canvasEl.style.opacity = '1';

    const ctx = this.canvasEl.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    this.ctx = ctx;

    const paperHex = PAPER_HEX[paperTheme] || '#FAF6EE';
    ctx.fillStyle = paperHex;
    ctx.fillRect(0, 0, size, size);

    const N = this.gridSize;
    this.cells = new Array(N * N).fill(false);
    this.targetCells = [];
    for (let gy = 0; gy < N; gy++) {
      for (let gx = 0; gx < N; gx++) {
        const nx = (gx + 0.5) / N - 0.5;
        const ny = (gy + 0.5) / N - 0.5;
        if (Math.hypot(nx, ny) <= 0.34) {
          this.targetCells.push(gy * N + gx);
        }
      }
    }
    this.revealedCount = 0;
    this.onProgress(0);

    const url = buildSketchSvgDataUrl(item, isLetterCard, paperHex);
    const img = new Image();
    img.onload = () => {
      if (this.activeToken !== token) return;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = paperHex;
      ctx.fillRect(0, 0, size, size);
      const pad = 14;
      ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);
    };
    img.src = url;
  }

  markPoint(px, py, rect, brushRadius) {
    const N = this.gridSize;
    const cellW = rect.width / N;
    const cellH = rect.height / N;
    const minGx = Math.max(0, Math.floor((px - brushRadius) / cellW));
    const maxGx = Math.min(N - 1, Math.floor((px + brushRadius) / cellW));
    const minGy = Math.max(0, Math.floor((py - brushRadius) / cellH));
    const maxGy = Math.min(N - 1, Math.floor((py + brushRadius) / cellH));

    for (let gy = minGy; gy <= maxGy; gy++) {
      for (let gx = minGx; gx <= maxGx; gx++) {
        const cx = (gx + 0.5) * cellW;
        const cy = (gy + 0.5) * cellH;
        if (Math.hypot(cx - px, cy - py) <= brushRadius) {
          const idx = gy * N + gx;
          if (!this.cells[idx]) {
            this.cells[idx] = true;
            if (this.targetCells.includes(idx)) {
              this.revealedCount++;
            }
          }
        }
      }
    }
  }

  rubAt(x, y, prevPt) {
    if (!this.ctx || this.completed) return;

    if (!this.hasTouched) {
      this.hasTouched = true;
      this.hintEl.classList.add('hidden');
    }

    const rect = this.canvasEl.getBoundingClientRect();
    const brushRadius = Math.max(26, rect.width * 0.095);

    this.ctx.save();
    this.ctx.globalCompositeOperation = 'destination-out';
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.lineWidth = brushRadius * 2;
    this.ctx.beginPath();
    if (prevPt) {
      this.ctx.moveTo(prevPt.x, prevPt.y);
      this.ctx.lineTo(x, y);
      this.ctx.stroke();
    } else {
      this.ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.restore();

    if (prevPt) {
      const dist = Math.hypot(x - prevPt.x, y - prevPt.y);
      const steps = Math.max(1, Math.ceil(dist / (brushRadius * 0.5)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        this.markPoint(prevPt.x + (x - prevPt.x) * t, prevPt.y + (y - prevPt.y) * t, rect, brushRadius);
      }
    } else {
      this.markPoint(x, y, rect, brushRadius);
    }

    const pct = (this.revealedCount / Math.max(1, this.targetCells.length)) * 100;
    this.onProgress(Math.min(100, (pct / 72) * 100));

    if (pct >= 72) {
      this.completed = true;
      this.onProgress(100);
      this.canvasEl.classList.add('fade-out-mask');
      this.onComplete();
    }
  }
}
