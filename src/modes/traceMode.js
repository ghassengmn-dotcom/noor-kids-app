// ============================================================================
// Mode 3: Strict Guided Letter Tracing Engine with 3-Tier Quality Evaluation
// - Clips all crayon ink strictly INSIDE the rendered letter silhouette.
// - Rejects strokes outside the letter frame (zero progress, gentle feedback).
// - Evaluates attempt quality:
//     * 'great' (رائع!)       — clean inside tracing (<= 14% outside moves)
//     * 'good'  (أحسنت!)      — completed with some slip-outs (15%–40%)
//     * 'retry' (أعد المحاولة) — too many outside mistakes (> 40% outside)
// ============================================================================

export function evaluateTraceQuality(insideMoves, outsideMoves) {
  const total = insideMoves + outsideMoves;
  if (total === 0) return { quality: 'retry', accuracy: 0 };
  const outsideRatio = outsideMoves / total;
  const accuracy = Math.round((1 - outsideRatio) * 100);
  if (outsideRatio <= 0.12) return { quality: 'great', accuracy };
  if (outsideRatio <= 0.28) return { quality: 'good', accuracy };
  return { quality: 'retry', accuracy };
}

export class TraceMode {
  constructor({ stageEl, guideCanvas, drawCanvas, demoDotEl, onProgress, onComplete, onOutside }) {
    this.stageEl = stageEl;
    this.guideCanvas = guideCanvas;
    this.drawCanvas = drawCanvas;
    this.demoDotEl = demoDotEl;
    this.onProgress = onProgress;
    this.onComplete = onComplete;
    this.onOutside = onOutside;

    this.drawCtx = null;
    this.maskCanvas = null;
    this.inkCanvas = null;
    this.inkCtx = null;
    this.hitRes = 180;
    this.hitMask = null;

    this.size = 320;
    this.dpr = 1;
    this.crayon = '#CE7353';
    this.drawing = false;
    this.lastInsidePt = null;
    this.lastMetricPt = null;
    this.insideMoves = 0;
    this.outsideMoves = 0;

    this.checkpoints = [];
    this.hitCount = 0;
    this.completed = false;
    this.currentItem = null;
    this.currentLang = 'ar';
    this.demoAnimId = null;
    this.lastOutsideFeedbackAt = 0;
    this.outsideRings = [];

    this.bindEvents();
  }

  setCrayon(hex) {
    this.crayon = hex;
  }

  bindEvents() {
    const getPos = (e) => {
      const rect = this.drawCanvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.drawCanvas.addEventListener('pointerdown', (e) => {
      if (this.completed) return;
      this.stopDemo();
      this.drawCanvas.setPointerCapture(e.pointerId);
      this.drawing = true;
      this.lastInsidePt = null;
      this.lastMetricPt = null;
      const pt = getPos(e);
      this.handlePointerPoint(pt.x, pt.y, true);
    });

    this.drawCanvas.addEventListener('pointermove', (e) => {
      if (!this.drawing || this.completed) return;
      const pt = getPos(e);
      this.handlePointerPoint(pt.x, pt.y, false);
    });

    const end = () => {
      this.drawing = false;
      this.lastInsidePt = null;
      this.lastMetricPt = null;
    };
    this.drawCanvas.addEventListener('pointerup', end);
    this.drawCanvas.addEventListener('pointercancel', end);
  }

  stopDemo() {
    if (this.demoAnimId) {
      cancelAnimationFrame(this.demoAnimId);
      this.demoAnimId = null;
    }
    this.demoDotEl.classList.add('hidden');
  }

  getFontSpec(canvasSize) {
    const fontSize = Math.round(canvasSize * 0.60);
    return `800 ${fontSize}px 'Geeza Pro', 'Noto Sans Arabic', 'SF Pro Rounded', ui-rounded, system-ui, sans-serif`;
  }

  getCenterY(canvasSize, lang) {
    return lang === 'ar' ? canvasSize * 0.50 : canvasSize * 0.53;
  }

  load(item, lang) {
    this.stopDemo();
    this.completed = false;
    this.drawing = false;
    this.lastInsidePt = null;
    this.lastMetricPt = null;
    this.insideMoves = 0;
    this.outsideMoves = 0;
    this.outsideRings = [];
    this.currentItem = item;
    this.currentLang = lang;

    const rect = this.stageEl.getBoundingClientRect();
    const size = Math.max(240, Math.round(rect.width));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.size = size;
    this.dpr = dpr;

    [this.guideCanvas, this.drawCanvas].forEach((c) => {
      c.width = size * dpr;
      c.height = size * dpr;
    });

    const gCtx = this.guideCanvas.getContext('2d');
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gCtx.clearRect(0, 0, size, size);

    const dCtx = this.drawCanvas.getContext('2d');
    dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dCtx.clearRect(0, 0, size, size);
    this.drawCtx = dCtx;

    const glyph = item ? (item.glyph || item.word[0]) : 'أ';
    const fontSpec = this.getFontSpec(size);
    const cy = this.getCenterY(size, lang);

    // 1. Draw recessed letter frame + dashed boundary outline
    gCtx.save();
    gCtx.font = fontSpec;
    gCtx.textAlign = 'center';
    gCtx.textBaseline = 'middle';
    gCtx.lineJoin = 'round';
    gCtx.lineCap = 'round';
    gCtx.fillStyle = '#EAE1D2';
    gCtx.fillText(glyph, size / 2, cy);
    gCtx.lineWidth = 3;
    gCtx.setLineDash([7, 5]);
    gCtx.strokeStyle = '#A99C8B';
    gCtx.strokeText(glyph, size / 2, cy);
    gCtx.restore();

    // 2. Draw subtle stroke-direction guide + start dot inside the letter
    if (item && Array.isArray(item.stroke) && item.stroke.length >= 2) {
      gCtx.save();
      gCtx.strokeStyle = 'rgba(206, 115, 83, 0.42)';
      gCtx.lineWidth = 2.6;
      gCtx.setLineDash([4, 6]);
      gCtx.lineCap = 'round';
      gCtx.beginPath();
      item.stroke.forEach(([nx, ny], idx) => {
        const px = nx * size;
        const py = ny * size;
        if (idx === 0) gCtx.moveTo(px, py);
        else gCtx.lineTo(px, py);
      });
      gCtx.stroke();

      const [sx, sy] = item.stroke[0];
      gCtx.setLineDash([]);
      gCtx.beginPath();
      gCtx.arc(sx * size, sy * size, 11, 0, Math.PI * 2);
      gCtx.fillStyle = 'rgba(206, 115, 83, 0.24)';
      gCtx.fill();
      gCtx.beginPath();
      gCtx.arc(sx * size, sy * size, 5, 0, Math.PI * 2);
      gCtx.fillStyle = '#CE7353';
      gCtx.fill();
      gCtx.restore();
    }

    // 3. Visual clipping mask canvas
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = size * dpr;
    maskCanvas.height = size * dpr;
    const mCtx = maskCanvas.getContext('2d');
    mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mCtx.font = fontSpec;
    mCtx.textAlign = 'center';
    mCtx.textBaseline = 'middle';
    mCtx.lineJoin = 'round';
    mCtx.lineCap = 'round';
    mCtx.fillStyle = '#000';
    mCtx.strokeStyle = '#000';
    mCtx.lineWidth = 4;
    mCtx.fillText(glyph, size / 2, cy);
    mCtx.strokeText(glyph, size / 2, cy);
    this.maskCanvas = maskCanvas;

    // 4. Offscreen ink canvas
    const inkCanvas = document.createElement('canvas');
    inkCanvas.width = size * dpr;
    inkCanvas.height = size * dpr;
    const inkCtx = inkCanvas.getContext('2d');
    inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.inkCanvas = inkCanvas;
    this.inkCtx = inkCtx;

    // 5. Exact checkpoints + strict inside-frame binary hit mask
    const res = this.hitRes;
    const exactOff = document.createElement('canvas');
    exactOff.width = res;
    exactOff.height = res;
    const eCtx = exactOff.getContext('2d');
    eCtx.font = this.getFontSpec(res);
    eCtx.textAlign = 'center';
    eCtx.textBaseline = 'middle';
    eCtx.fillStyle = '#000';
    eCtx.fillText(glyph, res / 2, this.getCenterY(res, lang));
    const exactPixels = eCtx.getImageData(0, 0, res, res).data;

    const checkpoints = [];
    const scale = size / res;
    for (let py = 0; py < res; py += 5) {
      for (let px = 0; px < res; px += 5) {
        if (exactPixels[(py * res + px) * 4 + 3] > 120) {
          checkpoints.push({ x: px * scale, y: py * scale, hit: false });
        }
      }
    }
    this.checkpoints = checkpoints;
    this.hitCount = 0;

    const hitOff = document.createElement('canvas');
    hitOff.width = res;
    hitOff.height = res;
    const hCtx = hitOff.getContext('2d');
    hCtx.font = this.getFontSpec(res);
    hCtx.textAlign = 'center';
    hCtx.textBaseline = 'middle';
    hCtx.lineJoin = 'round';
    hCtx.lineCap = 'round';
    hCtx.fillStyle = '#000';
    hCtx.strokeStyle = '#000';
    hCtx.lineWidth = Math.max(4, Math.round(res * 0.032));
    hCtx.fillText(glyph, res / 2, this.getCenterY(res, lang));
    hCtx.strokeText(glyph, res / 2, this.getCenterY(res, lang));

    const hitPixels = hCtx.getImageData(0, 0, res, res).data;
    const hitMask = new Uint8Array(res * res);
    for (let i = 0; i < res * res; i++) {
      hitMask[i] = hitPixels[i * 4 + 3] > 80 ? 1 : 0;
    }
    this.hitMask = hitMask;

    this.onProgress(0);
  }

  isInsideLetter(x, y) {
    if (!this.hitMask) return false;
    const mx = Math.round((x / this.size) * this.hitRes);
    const my = Math.round((y / this.size) * this.hitRes);
    if (mx < 0 || my < 0 || mx >= this.hitRes || my >= this.hitRes) return false;
    return this.hitMask[my * this.hitRes + mx] === 1;
  }

  recordMoveMetric(x, y, isInside, isDown) {
    if (isDown || !this.lastMetricPt) {
      if (isInside) this.insideMoves += 1;
      else this.outsideMoves += 1;
      this.lastMetricPt = { x, y };
      return;
    }
    const dist = Math.hypot(x - this.lastMetricPt.x, y - this.lastMetricPt.y);
    if (dist >= 8) {
      const units = Math.max(1, Math.round(dist / 8));
      if (isInside) this.insideMoves += units;
      else this.outsideMoves += units;
      this.lastMetricPt = { x, y };
    }
  }

  triggerOutsideFeedback(x, y) {
    const now = performance.now();
    this.outsideRings.push({ x, y, createdAt: now });
    if (this.outsideRings.length > 6) this.outsideRings.shift();
    this.compositeToScreen();

    if (now - this.lastOutsideFeedbackAt > 650) {
      this.lastOutsideFeedbackAt = now;
      if (this.onOutside) this.onOutside();
    }

    setTimeout(() => {
      const cutoff = performance.now() - 360;
      this.outsideRings = this.outsideRings.filter((r) => r.createdAt > cutoff);
      this.compositeToScreen();
    }, 380);
  }

  handlePointerPoint(x, y, isDown) {
    if (this.completed || !this.inkCtx) return;

    const insideNow = this.isInsideLetter(x, y);
    this.recordMoveMetric(x, y, insideNow, isDown);

    if (!insideNow) {
      this.lastInsidePt = null;
      this.triggerOutsideFeedback(x, y);
      return;
    }

    const brushSize = Math.max(18, this.size * 0.068);
    const prev = this.lastInsidePt;

    const validPoints = [];
    if (prev) {
      const dist = Math.hypot(x - prev.x, y - prev.y);
      const steps = Math.max(1, Math.ceil(dist / 4));
      let crossedOutside = false;
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const sx = prev.x + (x - prev.x) * t;
        const sy = prev.y + (y - prev.y) * t;
        if (!this.isInsideLetter(sx, sy)) {
          crossedOutside = true;
          break;
        }
        validPoints.push({ x: sx, y: sy });
      }
      if (crossedOutside) {
        this.paintInkDot(x, y, brushSize);
        this.markCheckpoints([{ x, y }], brushSize);
        this.lastInsidePt = { x, y };
      } else {
        this.paintInkSegment(prev.x, prev.y, x, y, brushSize);
        this.markCheckpoints(validPoints, brushSize);
        this.lastInsidePt = { x, y };
      }
    } else {
      this.paintInkDot(x, y, brushSize);
      this.markCheckpoints([{ x, y }], brushSize);
      this.lastInsidePt = { x, y };
    }

    this.compositeToScreen();
    this.checkCompletion();
  }

  paintInkDot(x, y, brushSize) {
    this.inkCtx.save();
    this.inkCtx.fillStyle = this.crayon;
    this.inkCtx.beginPath();
    this.inkCtx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
    this.inkCtx.fill();
    this.inkCtx.restore();
  }

  paintInkSegment(x1, y1, x2, y2, brushSize) {
    this.inkCtx.save();
    this.inkCtx.strokeStyle = this.crayon;
    this.inkCtx.lineWidth = brushSize;
    this.inkCtx.lineCap = 'round';
    this.inkCtx.lineJoin = 'round';
    this.inkCtx.beginPath();
    this.inkCtx.moveTo(x1, y1);
    this.inkCtx.lineTo(x2, y2);
    this.inkCtx.stroke();
    this.inkCtx.restore();
  }

  markCheckpoints(points, brushSize) {
    const hitRadius = brushSize * 0.58;
    for (let i = 0; i < this.checkpoints.length; i++) {
      const cp = this.checkpoints[i];
      if (cp.hit) continue;
      for (let p = 0; p < points.length; p++) {
        if (Math.hypot(cp.x - points[p].x, cp.y - points[p].y) <= hitRadius) {
          cp.hit = true;
          this.hitCount++;
          break;
        }
      }
    }
  }

  compositeToScreen() {
    if (!this.drawCtx || !this.maskCanvas || !this.inkCanvas) return;
    const ctx = this.drawCtx;
    const size = this.size;

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(this.maskCanvas, 0, 0, size, size);

    ctx.globalCompositeOperation = 'source-in';
    ctx.drawImage(this.inkCanvas, 0, 0, size, size);

    ctx.globalCompositeOperation = 'source-over';
    const now = performance.now();
    for (const ring of this.outsideRings) {
      const age = (now - ring.createdAt) / 360;
      if (age >= 1) continue;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 8 + age * 8, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(206, 95, 74, ${(1 - age) * 0.65})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  checkCompletion() {
    const rawPct = (this.hitCount / Math.max(1, this.checkpoints.length)) * 100;
    const targetPct = 84;
    this.onProgress(Math.min(100, (rawPct / targetPct) * 100));

    if (rawPct >= targetPct && !this.completed) {
      this.completed = true;
      this.outsideRings = [];
      this.onProgress(100);

      const evaluation = evaluateTraceQuality(this.insideMoves, this.outsideMoves);
      if (evaluation.quality !== 'retry') {
        this.inkCtx.save();
        this.inkCtx.fillStyle = this.crayon;
        this.inkCtx.fillRect(0, 0, this.size, this.size);
        this.inkCtx.restore();
      }
      this.compositeToScreen();
      this.onComplete(evaluation);
    }
  }

  playStrokeDemo() {
    this.stopDemo();
    const pts = this.currentItem && this.currentItem.stroke;
    if (!pts || pts.length < 2) return;

    this.demoDotEl.classList.remove('hidden');
    const segs = [];
    let totalLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segs.push({ a: pts[i], b: pts[i + 1], len });
      totalLen += len;
    }

    const durationMs = Math.max(1200, Math.min(2400, totalLen * 2100));
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      let targetDist = progress * totalLen;
      let curX = pts[0][0];
      let curY = pts[0][1];

      for (const seg of segs) {
        if (targetDist <= seg.len || seg === segs[segs.length - 1]) {
          const t = seg.len > 0 ? Math.min(1, targetDist / seg.len) : 1;
          curX = seg.a[0] + (seg.b[0] - seg.a[0]) * t;
          curY = seg.a[1] + (seg.b[1] - seg.a[1]) * t;
          break;
        }
        targetDist -= seg.len;
      }

      this.demoDotEl.style.left = `${curX * 100}%`;
      this.demoDotEl.style.top = `${curY * 100}%`;

      if (progress < 1) {
        this.demoAnimId = requestAnimationFrame(step);
      } else {
        setTimeout(() => this.stopDemo(), 320);
      }
    };

    this.demoAnimId = requestAnimationFrame(step);
  }
}
