'use client';

import { useEffect, useRef } from 'react';
import { dotText, textWidth } from '@/dots/font';

const SHADES = 14;

/* A bed of metal pins seen from the front and above. Words push out from behind; the pointer presses its own shape. */
export default function PinBoard({ words, label }: { words: string[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const c = el?.getContext('2d');
    if (!el || !c) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cols = 0;
    let rows = 0;
    let gap = 0;
    let dpr = 1;
    let z = new Float32Array(0);
    let v = new Float32Array(0);
    let goal: Uint8Array[] = [];
    let heads: HTMLCanvasElement[] = [];
    let raf = 0;
    let time = 0;
    let last = 0;
    const hand = { x: -99, y: -99, on: 0, goal: 0 };
    const waves: { x: number; y: number; t: number }[] = [];

    const layout = () => {
      const b = el.getBoundingClientRect();
      if (!b.width) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(b.width * dpr);
      el.height = Math.round(b.height * dpr);
      const small = b.width < 700;
      cols = small ? 46 : 98;
      gap = el.width / cols;
      rows = Math.ceil(el.height / (gap * 0.86)) + 2;
      z = new Float32Array(cols * rows);
      v = new Float32Array(cols * rows);
      const k = small ? 1 : 2;
      goal = words.map((w) => {
        const g = new Uint8Array(cols * rows);
        dotText((x, y, a, h) => {
          for (let j = 0; j < h; j++) for (let i = 0; i < a; i++) if (x + i >= 0 && x + i < cols && y + j < rows) g[(y + j) * cols + x + i] = 1;
        }, w, Math.round((cols - textWidth(w, k)) / 2), Math.round((rows - 7 * k) / 2) + 1, k);
        return g;
      });
      const r = gap * 0.42;
      heads = Array.from({ length: SHADES }, (_, s) => {
        const h = document.createElement('canvas');
        h.width = h.height = Math.ceil(gap) + 2;
        const g = h.getContext('2d')!;
        const m = h.width / 2;
        const t = s / (SHADES - 1);
        const grad = g.createRadialGradient(m - r * 0.35, m - r * 0.45, r * 0.1, m, m, r);
        const tone = (a: number, b2: number) => Math.round(a + (b2 - a) * t);
        grad.addColorStop(0, `rgb(${tone(92, 255)},${tone(102, 246)},${tone(98, 178)})`);
        grad.addColorStop(0.55, `rgb(${tone(46, 242)},${tone(54, 212)},${tone(51, 61)})`);
        grad.addColorStop(1, `rgb(${tone(20, 150)},${tone(26, 124)},${tone(24, 20)})`);
        g.fillStyle = grad;
        g.beginPath();
        g.arc(m, m, r, 0, 7);
        g.fill();
        return h;
      });
    };

    const draw = () => {
      c.fillStyle = '#0b0f0e';
      c.fillRect(0, 0, el.width, el.height);
      const step = gap * 0.86;
      const w = Math.max(1, gap * 0.34);
      for (let r = 0; r < rows; r++) {
        for (let q = 0; q < cols; q++) {
          const h = z[r * cols + q];
          const x = q * gap + gap / 2;
          const y = r * step;
          const up = h * gap * 1.9;
          if (up > 1) {
            const shade = Math.round(24 + h * 44);
            c.fillStyle = `rgb(${shade + 8},${shade + 10},${shade})`;
            c.fillRect(x - w / 2, y - up, w, up);
            c.fillStyle = 'rgba(0,0,0,0.35)';
            c.fillRect(x + w * 0.12, y - up, w * 0.38, up);
          }
          const s = heads[Math.max(0, Math.min(SHADES - 1, Math.round(h * (SHADES - 1))))];
          c.drawImage(s, x - s.width / 2, y - up - s.height / 2);
        }
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - (last || now)) / 1000, 0.033);
      last = now;
      time += dt;
      hand.on += (hand.goal - hand.on) * Math.min(1, dt * 9);
      const beat = 3.6;
      const word = goal[Math.floor(time / beat) % goal.length];
      const part = time % beat;
      for (let i = 0; i < z.length; i++) {
        const x = i % cols;
        const y = (i / cols) | 0;
        // Letters rise from left to right, then drop before the next word.
        const show = part > (x / cols) * 0.7 && part < beat - 0.5 ? 1 : 0;
        let t = word[i] * show + 0.05 + 0.04 * Math.sin(x * 0.35 + time * 1.4) * Math.cos(y * 0.5 - time);
        if (hand.on > 0.01) {
          const d = (x - hand.x) ** 2 + (y - hand.y) ** 2;
          if (d < 60) t = Math.max(t, Math.exp(-d / 14) * 1.15 * hand.on);
        }
        for (const q of waves) {
          const d = Math.hypot(x - q.x, y - q.y) - (time - q.t) * 42;
          if (d > -4 && d < 4) t += Math.exp(-d * d * 0.3) * Math.max(0, 1 - (time - q.t) * 0.5);
        }
        v[i] += ((t - z[i]) * 210 - v[i] * 17) * dt;
        z[i] += v[i] * dt;
      }
      while (waves.length && time - waves[0].t > 2.2) waves.shift();
      draw();
    };

    const still = () => {
      if (!goal.length) return;
      for (let i = 0; i < z.length; i++) z[i] = goal[0][i];
      draw();
    };
    layout();
    draw();
    if (reduced) still();
    const size = new ResizeObserver(() => {
      if (Math.round(el.getBoundingClientRect().width * dpr) === el.width) return;
      layout();
      if (reduced) still();
      else draw();
    });
    size.observe(el);
    let seen = false;
    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (seen && !document.hidden && !reduced) raf = requestAnimationFrame(frame);
    };
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    });
    view.observe(el);
    document.addEventListener('visibilitychange', run);
    const at = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      return { x: ((e.clientX - b.left) * dpr) / gap, y: ((e.clientY - b.top) * dpr) / (gap * 0.86) + 1 };
    };
    const move = (e: PointerEvent) => {
      Object.assign(hand, at(e));
      hand.goal = 1;
    };
    const leave = () => (hand.goal = 0);
    const press = (e: PointerEvent) => waves.push({ ...at(e), t: time });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerdown', press);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      view.disconnect();
      document.removeEventListener('visibilitychange', run);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointerdown', press);
    };
  }, [words]);

  return <canvas ref={ref} role="img" aria-label={label} className="block h-[220px] w-full border-y border-line md:h-[380px]" />;
}
