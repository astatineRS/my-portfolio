import { scenes, stills, type SceneName, type Params } from './scenes';
import { Pen } from './pen';

export type Theme = 'dark' | 'yellow';
const themes = {
  dark: { bg: '#0f1413', off: '#1b2321', a: '#f2d43d', b: '#f1f4ee' },
  yellow: { bg: '#f2d43d', off: '#e0c22f', a: '#10140f', b: '#fffdf0' },
};

const LEVELS = 4; // disc sizes, used for halftone shading
const STEPS = 7; // drawn positions of a disc turning over
const FLIP = 0.22; // seconds for one disc to turn over

export type BoardOptions = {
  scene: SceneName;
  cols: number;
  /* The fewest rows the scene needs. Dots shrink to fit them. */
  rows?: number;
  theme?: Theme;
  params?: Params;
  reduced?: boolean;
};

/* A flip-dot sign. Scenes are drawn small, one pixel per disc; only discs that change are repainted. */
export class Board {
  cols = 0;
  rows = 0;
  params: Params;
  paint: Uint8Array | null = null;
  private ctx: CanvasRenderingContext2D;
  private pen = new Pen();
  private cell = 0;
  private ox = 0;
  private oy = 0;
  private shown = new Uint8Array(0);
  private next = new Uint8Array(0);
  private phase = new Float32Array(0);
  private heat = new Float32Array(0);
  private sheet = document.createElement('canvas');
  private raf = 0;
  private last = 0;
  private clock = 0;
  private sceneAt = -1;
  private rings: { x: number; y: number; t: number }[] = [];

  constructor(private canvas: HTMLCanvasElement, private o: BoardOptions) {
    this.ctx = canvas.getContext('2d')!;
    this.params = o.params ?? {};
  }

  resize() {
    const box = this.canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(box.width * dpr);
    const h = Math.round(box.height * dpr);
    if (w === this.canvas.width && h === this.canvas.height && this.cols) return;
    this.canvas.width = w;
    this.canvas.height = h;
    this.cell = Math.max(3, Math.floor(Math.min(w / this.o.cols, this.o.rows ? h / this.o.rows : Infinity) + 0.35));
    this.cols = Math.ceil(w / this.cell);
    this.rows = Math.ceil(h / this.cell);
    this.ox = Math.floor((w - this.cols * this.cell) / 2);
    this.oy = Math.floor((h - this.rows * this.cell) / 2);
    const n = this.cols * this.rows;
    this.shown = new Uint8Array(n);
    this.next = new Uint8Array(n);
    this.phase = new Float32Array(n).fill(1);
    this.heat = new Float32Array(n);
    if (this.paint) this.paint = new Uint8Array(n);
    this.pen.resize(this.cols, this.rows);
    this.sprites();
    for (let i = 0; i < n; i++) this.stamp(i, 0, STEPS - 1);
    this.sceneAt = -1;
    if (this.o.reduced) this.settle();
  }

  private sprites() {
    const c = this.cell;
    const t = themes[this.o.theme ?? 'dark'];
    this.sheet.width = c * STEPS;
    this.sheet.height = c * (LEVELS * 2 + 1);
    const g = this.sheet.getContext('2d')!;
    g.fillStyle = t.bg;
    g.fillRect(0, 0, this.sheet.width, this.sheet.height);
    for (let s = 0; s <= LEVELS * 2; s++) {
      const level = s === 0 ? 0 : ((s - 1) % LEVELS) + 1;
      const r = c * (s === 0 ? 0.2 : 0.16 + 0.27 * (level / LEVELS));
      g.fillStyle = s === 0 ? t.off : s <= LEVELS ? t.a : t.b;
      for (let k = 0; k < STEPS; k++) {
        g.beginPath();
        g.ellipse(k * c + c / 2, s * c + c / 2, Math.max(r * Math.sin(((k + 1) / STEPS) * (Math.PI / 2)), 0.4), r, Math.PI / 4, 0, 7);
        g.fill();
      }
    }
  }

  private stamp(i: number, state: number, step: number) {
    const c = this.cell;
    const x = this.ox + (i % this.cols) * c;
    const y = this.oy + Math.floor(i / this.cols) * c;
    this.ctx.drawImage(this.sheet, step * c, state * c, c, c, x, y, c, c);
  }

  private read(t: number) {
    const { pen, cols, rows } = this;
    pen.clear();
    scenes[this.o.scene](pen, t, this.params);
    const d = pen.pixels();
    for (let i = 0; i < cols * rows; i++) {
      const a = d[i * 4];
      const b = d[i * 4 + 1];
      let s = b > a ? (b > 24 ? LEVELS + Math.min(LEVELS, Math.ceil((b / 255) * LEVELS)) : 0) : a > 24 ? Math.min(LEVELS, Math.ceil((a / 255) * LEVELS)) : 0;
      if (this.paint?.[i]) s = LEVELS;
      const h = this.heat[i];
      if (h > 0.35) s = s === 0 ? LEVELS * 2 : 0;
      if (this.rings.length) {
        const x = i % cols;
        const y = (i / cols) | 0;
        for (let k = 0; k < this.rings.length; k++) {
          const g = this.rings[k];
          if (Math.abs(Math.hypot(x - g.x, y - g.y) - (t - g.t) * 34) < 1.1) s = s === 0 ? LEVELS * 2 : 0;
        }
      }
      this.next[i] = s;
    }
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min((now - (this.last || now)) / 1000, 0.05);
    this.last = now;
    this.clock += dt;
    if (!this.cols) return;
    // Scenes move at 30 frames a second; discs turn at the screen's own rate.
    if (this.clock - this.sceneAt > 0.032) {
      this.sceneAt = this.clock;
      this.rings = this.rings.filter((g) => this.clock - g.t < 3);
      this.read(this.clock);
    }
    const { shown, next, phase, heat } = this;
    for (let i = 0; i < shown.length; i++) {
      if (heat[i] > 0) heat[i] -= dt * 1.5;
      if (phase[i] >= 1) {
        if (shown[i] === next[i]) continue;
        const same = shown[i] && next[i] && shown[i] <= LEVELS === next[i] <= LEVELS;
        if (same) {
          shown[i] = next[i];
          this.stamp(i, shown[i], STEPS - 1);
          continue;
        }
        phase[i] = 0;
      }
      const was = phase[i];
      phase[i] = Math.min(1, was + dt / FLIP);
      if (was < 0.5 && phase[i] >= 0.5) shown[i] = next[i];
      const p = phase[i] < 0.5 ? 1 - phase[i] * 2 : phase[i] * 2 - 1;
      this.stamp(i, shown[i], Math.min(STEPS - 1, Math.floor(p * STEPS)));
    }
  };

  settle() {
    if (!this.cols) return;
    this.read(stills[this.o.scene] ?? 2.4);
    this.shown.set(this.next);
    this.phase.fill(1);
    for (let i = 0; i < this.shown.length; i++) this.stamp(i, this.shown[i], STEPS - 1);
  }

  start() {
    if (this.raf || this.o.reduced) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  get time() {
    return this.clock;
  }

  private at(clientX: number, clientY: number) {
    const b = this.canvas.getBoundingClientRect();
    const k = this.canvas.width / b.width;
    return { x: ((clientX - b.left) * k - this.ox) / this.cell, y: ((clientY - b.top) * k - this.oy) / this.cell };
  }

  touch(clientX: number, clientY: number, radius = 3) {
    const { x, y } = this.at(clientX, clientY);
    for (let r = Math.max(0, Math.floor(y - radius)); r <= Math.min(this.rows - 1, y + radius); r++)
      for (let c = Math.max(0, Math.floor(x - radius)); c <= Math.min(this.cols - 1, x + radius); c++) {
        const d = Math.hypot(c + 0.5 - x, r + 0.5 - y);
        if (d < radius) {
          const i = r * this.cols + c;
          this.heat[i] = Math.max(this.heat[i], 1.1 - (d / radius) * 0.5);
        }
      }
  }

  ring(clientX: number, clientY: number) {
    if (!this.o.reduced) this.rings.push({ ...this.at(clientX, clientY), t: this.clock });
  }

  /* Draws a thick line of discs that stay turned over. */
  draw(from: { x: number; y: number } | null, clientX: number, clientY: number) {
    const to = this.at(clientX, clientY);
    this.paint ??= new Uint8Array(this.cols * this.rows);
    const a = from ?? to;
    const n = Math.max(1, Math.ceil(Math.hypot(to.x - a.x, to.y - a.y) * 2));
    for (let k = 0; k <= n; k++) {
      const px = Math.floor(a.x + ((to.x - a.x) * k) / n);
      const py = Math.floor(a.y + ((to.y - a.y) * k) / n);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const x = px + c;
        const y = py + r;
        if (x >= 0 && y >= 0 && x < this.cols && y < this.rows) this.paint[y * this.cols + x] = 1;
      }
    }
    if (this.o.reduced) this.settle();
    return to;
  }

  wipe() {
    this.paint = null;
    if (this.o.reduced) this.settle();
  }
}
