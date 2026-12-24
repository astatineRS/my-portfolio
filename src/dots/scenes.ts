import type { Pen } from './pen';

export type Params = { stage?: number; since?: number; quiet?: boolean; focus?: number };
type Scene = (p: Pen, t: number, params: Params) => void;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v: number) => {
  const x = clamp(v);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const out = (v: number) => 1 - Math.pow(1 - clamp(v), 4);
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const mix = (a: number, b: number, v: number) => a + (b - a) * v;

const CURSOR = ['#      ', '##     ', '###    ', '####   ', '#####  ', '###### ', '####   ', '# ##   ', '   ##  '];
const CAR = ['......#######.....', '.....#...#..##....', '....#....#...##...', '.################.', '##################', '##################', '..###........###..', '...#..........#...'];
const HEART = ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'];
const CHECK = ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'];
const PERSON = ['.###.', '.###.', '..#..', '#####', '#.#.#', '..#..', '.#.#.', '.#.#.'];

function cursor(p: Pen, x: number, y: number) {
  p.none().rect(x - 1, y, 2, 9);
  p.b().art(CURSOR, x, y);
}
function handles(p: Pen, x: number, y: number, w: number, h: number) {
  p.b();
  for (const [a, b] of [[x, y], [x + w - 2, y], [x, y + h - 2], [x + w - 2, y + h - 2]]) p.rect(a, b, 2, 2);
}

/* The five stages a product goes through, on one phone. */
export const stages = [
  { word: 'SKETCH', label: 'Sketch', line: 'Rough idea, on paper' },
  { word: 'FRAME', label: 'Wireframe', line: 'Structure before style' },
  { word: 'SCREEN', label: 'Interface', line: 'Every state, designed' },
  { word: 'MOTION', label: 'Motion', line: 'Timing that explains' },
  { word: 'STORE', label: 'Store', line: 'Built and shipped' },
];
export const STAGE_SECONDS = 4.6;

const road = (u: number) => 0.5 + 0.34 * Math.sin(u * 5.2 + 0.6);

function phone(p: Pen, stage: number, t: number, x: number, y: number) {
  const w = 26;
  const h = 40;
  if (stage === 0) {
    const wob = (i: number) => Math.round(Math.sin(i * 0.9) * 0.62);
    const strokes: [number, number, number, number][] = [
      [x + 2, y + 1, x + w - 3, y], [x + w - 2, y + 1, x + w - 1, y + h - 3], [x + w - 3, y + h - 1, x + 3, y + h - 2], [x + 1, y + h - 3, x, y + 3],
      [x + 5, y + 7, x + 20, y + 6], [x + 20, y + 6, x + 21, y + 17], [x + 21, y + 17, x + 5, y + 18], [x + 5, y + 18, x + 5, y + 7],
      [x + 5, y + 7, x + 21, y + 17], [x + 5, y + 23, x + 17, y + 22], [x + 5, y + 27, x + 13, y + 26], [x + 6, y + 33, x + 20, y + 32], [x + 20, y + 32, x + 19, y + 36], [x + 19, y + 36, x + 6, y + 36], [x + 6, y + 36, x + 6, y + 33],
    ];
    const total = strokes.reduce((s, l) => s + Math.hypot(l[2] - l[0], l[3] - l[1]), 0);
    let left = total * span(t, 0.2, 3.4);
    let tip = [strokes[0][0], strokes[0][1]];
    p.a();
    for (const [a, b, c, d] of strokes) {
      const len = Math.hypot(c - a, d - b);
      const n = Math.min(len, left);
      for (let i = 0; i <= n; i++) {
        const v = i / len;
        const flat = Math.abs(c - a) > Math.abs(d - b);
        const px = mix(a, c, v) + (flat ? 0 : wob(i * 0.45));
        const py = mix(b, d, v) + (flat ? wob(i * 0.45) : 0);
        p.rect(px, py, 1, 1);
        tip = [px, py];
      }
      left -= len;
      if (left <= 0) break;
    }
    if (t < 3.7) {
      p.b().line(tip[0] + 1, tip[1] - 1, tip[0] + 9, tip[1] - 9).line(tip[0] + 2, tip[1] - 1, tip[0] + 10, tip[1] - 9).line(tip[0] + 2, tip[1], tip[0] + 10, tip[1] - 8);
    }
    return;
  }
  if (stage === 1) {
    const grow = (a: number, b: number) => out(span(t, a, b));
    p.a().frame(x, y, w, h * grow(0, 0.5) || 2, 2);
    const k = grow(0.5, 0.9);
    if (k > 0) {
      p.a().frame(x + 4, y + 5, 18 * k, 14 * k, 1);
      if (k === 1 || t > 0.95) p.a(0.45).line(x + 5, y + 6, x + 20, y + 17).line(x + 20, y + 6, x + 5, y + 17);
    }
    p.a(0.8).rect(x + 4, y + 22, 14 * grow(1, 1.3), 1).rect(x + 4, y + 25, 9 * grow(1.15, 1.45), 1);
    const m = ease(span(t, 2, 2.8));
    const bw = 18 * grow(1.4, 1.8);
    const bx = x + 4 + 14 * (1 - m);
    const by = y + 31 - 5 * (1 - m);
    if (bw > 2) p.none().rect(bx, by, bw, 5).a().frame(bx, by, bw, 5, 1);
    if (t > 1.8) {
      if (t < 3.4) handles(p, bx - 1, by - 1, 20, 7);
      cursor(p, bx + 12 + 8 * span(t, 3.2, 3.8), by + 3 + 3 * span(t, 3.2, 3.8));
    }
    return;
  }
  // Interface and store share the finished screen.
  p.a().frame(x, y, w, h, 2);
  const fill = out(span(t, 0, 0.7));
  for (let j = 0; j < 17 * fill; j++) for (let i = 0; i < w - 4; i++) {
    const street = (i + 3) % 8 === 0 || (j + 2) % 6 === 0;
    p.a(street ? 0.5 : 0.24).rect(x + 2 + i, y + 3 + j, 1, 1);
  }
  const go = stage === 4 ? (t * 0.32) % 1 : ease(span(t, 0.8, 2.4));
  p.b();
  for (let i = 0; i <= 20 * (stage === 4 ? 1 : go); i++) p.rect(x + 3 + i, y + 3 + Math.round(16 * road(i / 20)), 1, 1);
  const cx = x + 3 + 20 * go;
  const cy = y + 3 + 16 * road(go);
  p.none().rect(cx - 2, cy - 2, 5, 5).b().rect(cx - 1, cy - 1, 3, 3);
  const up = out(span(t, 0.5, 1.1));
  p.none().rect(x + 2, y + 21, w - 4, 16);
  p.a().rect(x + 4, y + 23, 4 * up, 4).rect(x + 10, y + 23, 11 * up, 1);
  p.a(0.5).rect(x + 10, y + 26, 7 * up, 1);
  const press = stage === 2 && t > 2.7 && t < 3.1;
  p.a().rect(x + 4 + (press ? 1 : 0), y + 31 + (press ? 1 : 0), (18 - (press ? 2 : 0)) * up, 5 - (press ? 2 : 0));
  if (stage === 2 && t > 1.8) cursor(p, x + mix(30, 15, ease(span(t, 1.8, 2.6))), y + mix(38, 33, ease(span(t, 1.8, 2.6))));
}

function curve(p: Pen, t: number, x: number, y: number, w: number, h: number) {
  p.a(0.35);
  for (let i = 0; i <= w; i += 4) p.rect(x + i, y + h, 1, 1);
  for (let i = 0; i <= h; i += 4) p.rect(x, y + i, 1, 1);
  const u = (t % 2.3) / 1.5;
  const n = Math.min(1, t / 0.9);
  p.a();
  let prev = y + h;
  for (let i = 0; i <= w * n; i++) {
    const py = Math.round(y + h - h * ease(i / w));
    p.rect(x + i, Math.min(prev, py), 1, Math.max(1, Math.abs(prev - py)));
    prev = py;
  }
  const v = clamp(u);
  p.b().disc(x + w * v, y + h - h * ease(v), 2);
  return ease(v);
}

const hero: Scene = (p, t, params) => {
  const stage = params.stage ?? 4;
  const s = params.quiet ? 3 : t - (params.since ?? 0);
  const { word } = stages[stage];
  const wide = p.w >= 120;
  const k = wide ? 2 : 1;
  const tw = p.textWidth(word, k);
  const group = wide ? 72 + 12 + 30 : 0;
  const left = wide ? Math.round((p.w - group) / 2) : Math.round((p.w - tw) / 2);
  const px = wide ? left + 84 : Math.round((p.w - 26) / 2);
  const py = wide ? Math.round((p.h - 40) / 2) : p.h - 44;
  const wy = wide ? Math.round((p.h - 14) / 2) : 4;
  p.a().text(word, left, wy, k);
  // progress of this stage, under the word
  const bar = wide ? 71 : tw;
  p.a(0.3).rect(left, wy + 7 * k + 3, bar, 1);
  p.b().rect(left, wy + 7 * k + 3, bar * clamp(s / STAGE_SECONDS), 1);
  if (stage === 3) {
    const v = curve(p, s, px - 3, py + 2, 32, 26);
    p.a(0.3).rect(px - 3, py + 35, 33, 1);
    for (let g = 3; g > 0; g--) p.a(0.2 + 0.15 * (3 - g)).disc(px - 3 + 32 * ease(clamp(((s % 2.3) - g * 0.07) / 1.5)), py + 35, 2);
    p.b().disc(px - 3 + 32 * v, py + 35, 2);
  } else {
    phone(p, stage, s, px, py);
    if (stage === 4 && s > 0.7) {
      const r = out(span(s, 0.7, 1.2));
      const bx = px + 25;
      const by = py + 3;
      p.none().disc(bx, by, 7 * r).b().disc(bx, by, 6 * r);
      if (r > 0.9) p.none().art(CHECK, bx - 3, by - 3);
    }
  }
};

const at = (p: Pen, w: number, h: number) => ({ x: Math.round((p.w - w) / 2), y: Math.round((p.h - h) / 2) });

/* A page is drawn piece by piece: each block is dragged out, then settles into what it will be. */
const wireframe: Scene = (p, time) => {
  const t = time % 8.4;
  const { x, y } = at(p, 46, 27);
  const each = 1.35;
  const parts = [[2, 2, 42, 5], [2, 9, 21, 16], [26, 9, 18, 8], [26, 20, 13, 5]];
  const gone = t > 7.8;
  p.a(0.4);
  for (let i = 0; i < 46; i += 2) p.rect(x + i, y, 1, 1).rect(x + i, y + 26, 1, 1);
  for (let i = 0; i < 27; i += 2) p.rect(x, y + i, 1, 1).rect(x + 45, y + i, 1, 1);
  if (gone) return;
  let cx = x + 34;
  let cy = y + 14;
  parts.forEach(([bx, by, w, h], i) => {
    const start = 0.5 + i * each;
    const go = ease(span(t, start, start + 0.7));
    const last = i ? parts[i - 1] : [34, 14, 0, 0];
    if (t < start && t >= start - (each - 0.7)) {
      const v = ease(span(t, start - (each - 0.7), start - 0.1));
      cx = x + mix(last[0] + last[2], bx, v);
      cy = y + mix(last[1] + last[3], by, v);
    }
    if (go <= 0) return;
    const ww = Math.max(2, w * go);
    const hh = Math.max(2, h * go);
    if (go < 1) {
      p.a().frame(x + bx, y + by, ww, hh, 0);
      handles(p, x + bx - 1, y + by - 1, ww + 2, hh + 2);
      cx = x + bx + ww;
      cy = y + by + hh;
      return;
    }
    const X = x + bx;
    const Y = y + by;
    if (i === 0) p.a().rect(X + 1, Y + 1, 6, 3).rect(X + 22, Y + 2, 5, 1).rect(X + 29, Y + 2, 5, 1).rect(X + 36, Y + 2, 5, 1);
    if (i === 1) p.a().frame(X, Y, w, h, 1).a(0.5).line(X + 1, Y + 1, X + w - 2, Y + h - 2).line(X + w - 2, Y + 1, X + 1, Y + h - 2);
    if (i === 2) p.a().rect(X, Y, 18, 2).rect(X, Y + 3, 12, 2).a(0.55).rect(X, Y + 7, 16, 1);
    if (i === 3) p.a().rect(X, Y, w, h).none().rect(X + 3, Y + 2, 7, 1);
  });
  const end = 0.5 + 3 * each + 0.7;
  if (t > end) {
    cx = x + mix(39, 34, ease(span(t, end, end + 0.7)));
    cy = y + mix(25, 22, ease(span(t, end, end + 0.7)));
  }
  cursor(p, cx, cy);
};

/* Three controls on the left, and what they change on the right. */
const ui: Scene = (p, time) => {
  const t = time % 7.2;
  const { x, y } = at(p, 48, 27);
  const off = ease(span(t, 6.5, 7));
  const on = ease(span(t, 0.9, 1.15)) - off;
  const v = ease(span(t, 2.1, 3.4)) - off;
  const saved = t > 4.6 && t < 6.5;
  // switch
  if (on > 0.5) p.a().rect(x + 1, y, 13, 7).rect(x, y + 1, 15, 5).none();
  else p.a().frame(x, y, 15, 7, 2);
  p.disc(x + mix(3, 11, on), y + 3, 1);
  p.a(0.5).rect(x + 18, y + 3, 5, 1);
  // slider
  p.a(0.45).rect(x, y + 13, 23, 1).a().rect(x, y + 12, 3 + 16 * v, 3);
  p.none().disc(x + 3 + 16 * v, y + 13, 3).b().disc(x + 3 + 16 * v, y + 13, 2);
  // button
  const press = t > 4.4 && t < 4.65 ? 1 : 0;
  p.a().rect(x + press, y + 20 + press, 23 - press * 2, 7 - press * 2).none();
  if (saved) p.b().art(CHECK, x + 8, y + 20);
  else p.rect(x + 6, y + 23, 11, 1);
  // preview
  const cx = x + 38;
  const r = 3 + 6 * v;
  p.a().frame(x + 27, y, 21, 27, 2);
  p.disc(cx - 1, y + 11, r);
  if (on < 0.5) p.none().disc(cx - 1, y + 11, r - 1.4);
  p.a(0.6).rect(x + 31, y + 22, 13, 1);
  if (saved) {
    const up = out(span(t, 4.6, 5));
    p.none().disc(x + 45, y + 2, 6 * up).b().disc(x + 45, y + 2, 5 * up);
    if (up > 0.9) p.none().art(CHECK, x + 42, y - 1);
  }
  const path = [[30, 16], [12, 4], [12, 4], [4, 14], [20, 14], [15, 24], [15, 24], [30, 16]];
  const when = [0, 0.8, 1.2, 1.9, 3.4, 4.2, 6.2, 7.2];
  let k = 0;
  while (k < when.length - 2 && t > when[k + 1]) k++;
  const m = ease(span(t, when[k], when[k + 1]));
  cursor(p, x + mix(path[k][0], path[k + 1][0], m), y + mix(path[k][1], path[k + 1][1], m));
};

const spring = (u: number) => {
  const v = clamp(u) - 1;
  return 1 + 3.1 * v * v * v + 2.1 * v * v;
};

/* A cursor bends a timing curve, and what plays beside it goes from stiff to lively. */
const motion: Scene = (p, time) => {
  const t = time % 9;
  const { x, y } = at(p, 49, 27);
  const k = ease(span(t, 2.6, 3.8)) - ease(span(t, 8.5, 9));
  const move = (u: number) => mix(clamp(u), spring(u), k);
  const beat = (t % 1.5) / 1.05;
  const f = move(beat);
  // curve
  p.a(0.4);
  for (let i = 0; i <= 20; i += 2) p.rect(x + i, y + 21, 1, 1).rect(x, y + 1 + i, 1, 1);
  p.a();
  let prev = 21;
  for (let i = 0; i <= 20; i++) {
    const cy = Math.round(21 - 16 * move(i / 20));
    p.rect(x + i, y + Math.min(prev, cy), 1, Math.max(1, Math.abs(prev - cy)));
    prev = cy;
  }
  const hx = x + mix(10, 8, k);
  const hy = y + mix(13, 0, k);
  p.a(0.6).line(x + 20, y + 5, hx, hy, 1, 1);
  p.b().rect(hx - 1, hy - 1, 3, 3).disc(x + 20 * clamp(beat), y + 21 - 16 * f, 1);
  // timeline
  p.a(0.4).rect(x, y + 25, 49, 1).a();
  for (const q of [0, 16, 32, 48]) p.rect(x + q, y + 24, 1, 3);
  p.b().rect(x + 48 * clamp(beat), y + 23, 1, 4);
  // what it moves
  const px = x + 26;
  p.a(0.3).rect(px, y + 9, 23, 1);
  if (k > 0.5) for (let g = 3; g > 0; g--) p.a(0.2 + 0.12 * (3 - g)).rect(px + 16 * move(beat - g * 0.06), y + 2, 7, 6);
  p.a().rect(px + 16 * f, y + 2, 7, 6);
  const big = Math.max(0, 4 * f);
  p.a().rect(px + 11 - 2 * big, y + 16 - big, 4 * big + 1, 2 * big + 1);
  if (f > 0.7) p.none().rect(px + 7, y + 16, 9, 1);
  const go = ease(span(t, 1.6, 2.4));
  const leave = ease(span(t, 4.2, 5));
  if (t < 8.4) cursor(p, mix(mix(x + 24, hx, go), x + 21, leave), mix(mix(y + 16, hy, go), y + 12, leave));
};

/* The same page, dragged from laptop width to phone width. */
const website: Scene = (p, time) => {
  const t = time % 8;
  const { x, y } = at(p, 47, 27);
  const m = ease(span(t, 3, 4.3)) - ease(span(t, 6.3, 7.5));
  const w = Math.round(mix(47, 19, m));
  const X = x + Math.round((47 - w) / 2);
  const show = (i: number) => out(span(t, 0.15 + i * 0.32, 0.6 + i * 0.32));
  const block = (i: number, a: number[], b: number[]) => {
    const g = show(i);
    if (g <= 0) return;
    const [bx, by, bw, bh] = a.map((n, q) => mix(n, b[q], m));
    const top = y + 6 + by + (1 - g) * 5;
    const h = Math.min(bh, y + 26 - top);
    if (h > 0) p.rect(X + bx, top, Math.min(bw, w - bx - 1), h);
  };
  p.a();
  block(1, [4, 2, 18, 3], [3, 8, 13, 2]);
  block(2, [4, 6, 13, 2], [3, 11, 9, 1]);
  p.b();
  block(3, [4, 10, 9, 3], [3, 13, 13, 3]);
  p.a(0.55);
  block(0, [26, 1, 18, 12], [3, 1, 13, 6]);
  p.a();
  block(4, [4, 15, 12, 5], [3, 17, 13, 3]);
  p.a(0.55);
  block(5, [18, 15, 12, 5], [3, 22, 13, 5]);
  if (m < 0.6) {
    p.a();
    block(6, [32, 15, 12, 5], [17, 15, 1, 5]);
  }
  p.a().frame(X, y, w, 27, 1).rect(X, y + 4, w, 1);
  p.b().rect(X + 2, y + 2, 1, 1).rect(X + 4, y + 2, 1, 1).rect(X + 6, y + 2, 1, 1);
  p.a(0.5).rect(X + 9, y + 2, Math.max(3, w - 14), 1);
  const near = ease(span(t, 2.3, 2.9));
  if (t > 1.8) cursor(p, X + w - 1 - 7 * (1 - near) - 7 * ease(span(t, 7.4, 7.9)), y + 15);
};

const MAIL = ['#########', '##.....##', '#.#...#.#', '#..#.#..#', '#...#...#', '#.......#', '#########'];
const DAY = ['.#.....#.', '#########', '#########', '#.......#', '#.#.#.#.#', '#.......#', '#########'];
const REPORT = ['.......##', '.......##', '....##.##', '....##.##', '.##.##.##', '.##.##.##', '#########'];

/* A message arrives. The robot replies, books the demo and sends the report, ticking each one off. */
const automation: Scene = (p, time) => {
  const { x, y } = at(p, 50, 27);
  const each = 1.6;
  const lead = 1.1;
  const t = time % (lead + each * 3 + 2);
  const s = t - lead;
  const now = clamp(Math.floor(s / each), 0, 2);
  const done = s >= each * 3;
  const out3 = ease(span(s, each * 3 + 1.3, each * 3 + 1.9));
  const row = (i: number) => y + 1 + i * 9;
  const reach = done ? 1 : s < 0 ? 0 : Math.max(0, now + ease(span(s - now * each, 0, 0.35)) - 1);
  const ix = x + 24 + Math.round(30 * out3);

  [MAIL, DAY, REPORT].forEach((icon, i) => {
    const part = span(s - i * each, 0.4, 1.15);
    const ry = row(i);
    const inX = i ? ix : ix + Math.round(30 * (1 - ease(span(t, 0.1, 0.9))));
    if (part > 0 || i === 0) p.a();
    else p.a(0.45);
    p.art(icon, inX, ry);
    if (t < 0.9 && i === 0) return;
    // the work, travelling from the icon to its tick
    p.a(0.4).rect(ix + 11, ry + 3, 7, 1).a().rect(ix + 11, ry + 3, 7 * part, 1);
    if (part > 0 && part < 1) p.b().rect(ix + 10 + 7 * part, ry + 2, 2, 3);
    if (part >= 1) p.a().rect(ix + 19, ry, 7, 7).b().art(CHECK, ix + 19, ry);
    else p.a(0.5).frame(ix + 19, ry, 7, 7, 1);
  });

  const hand = done ? row(1) + 3 : mix(row(0), row(2), reach / 2) + 3;
  const grip = done || s < 0 ? x + 20 : x + 22;
  const wrist = done || s < 0 ? y + 21 : hand;
  p.a().line(x + 14, y + 21, x + 18, wrist).line(x + 14, y + 22, x + 18, wrist + 1).rect(x + 18, wrist, grip - x - 18, 2);
  p.b().rect(grip - 1, wrist - 1, 2, 4);

  const hop = done && s < each * 3 + 1.2 ? Math.round(Math.abs(Math.sin((s - each * 3) * 7.5))) : 0;
  const hy = y + 3 - hop;
  const ping = s < 0 && time % 0.4 < 0.2;
  p.a().rect(x + 8, hy - 3, 1, 3).rect(x, hy, 17, 13).none().rect(x + 2, hy + 2, 13, 9);
  p.b().rect(x + (ping ? 6 : 7), hy - 4, ping ? 5 : 3, 2);
  if (done) {
    for (const e of [4, 10]) p.rect(x + e, hy + 5, 1, 1).rect(x + e + 1, hy + 4, 1, 1).rect(x + e + 2, hy + 5, 1, 1);
    p.a().rect(x + 6, hy + 7, 1, 1).rect(x + 7, hy + 8, 3, 1).rect(x + 10, hy + 7, 1, 1);
  } else {
    const look = Math.round(reach) - 1;
    const blink = time % 2.7 > 2.55;
    for (const e of [4, 10]) p.rect(x + e + (s < 0 ? 1 : 0), hy + 4 + (blink ? 1 : look), 3, blink ? 1 : 3);
    p.a().rect(x + 6, hy + 8, 5, 1);
  }
  p.a().rect(x + 6, y + 16, 5, 1).rect(x + 2, y + 17, 13, 8).rect(x + 3, y + 26, 4, 1).rect(x + 10, y + 26, 4, 1);
  p.b().rect(x + 5, y + 20, 2, 2);
};

/* A post is made, published to a phone, and liked. */
const social: Scene = (p, time) => {
  const t = time % 8.6;
  const { x, y } = at(p, 50, 28);
  const post = (px: number, py: number, w: number, step: number) => {
    const h = Math.round(w * 0.95);
    p.none().rect(px, py, w, h).a().frame(px, py, w, h, 1);
    if (step > 0) for (let i = 0; i < w - 2; i++) {
      const top = h * 0.78 - Math.max(0, h * 0.42 - Math.abs(i - w * 0.34) * 0.9, h * 0.28 - Math.abs(i - w * 0.7) * 0.9);
      const from = mix(h - 1, top, out(step));
      p.a(0.75).rect(px + 1 + i, py + from, 1, h - 1 - Math.round(from));
    }
    if (step > 1) p.b().disc(px + w * 0.72, py + mix(-3, h * 0.27, out(step - 1)), Math.max(1, w * 0.12));
  };
  // the phone
  const fx = x + 27;
  p.a().frame(fx, y, 17, 28, 2).rect(fx + 7, y + 1, 3, 1);
  const land = ease(span(t, 3.4, 4.2));
  const away = ease(span(t, 7.8, 8.5));
  const live = t >= 4.2 && t < 7.8;
  if (!live) p.a(0.3).rect(fx + 2, y + 7, 13, 12);
  p.a(0.6).rect(fx + 2, y + 4, 2, 2).rect(fx + 5, y + 4, 6, 1).rect(fx + 2, y + 25, 10, 1);
  // making it
  const step = span(t, 0.7, 1.2) + span(t, 1.6, 2.1);
  if (t < 3.4) {
    post(x, y, 20, step);
    const press = t > 3.05 && t < 3.3 ? 1 : 0;
    p.a().rect(x + press, y + 22 + press, 20 - press * 2, 6 - press * 2).none().rect(x + 6, y + 24, 6, 2).art(['#..', '##.', '###', '##.', '#..'].slice(0, 4), x + 13, y + 23);
    const cx = t < 1.3 ? mix(20, 7, ease(span(t, 0, 0.7))) : t < 2.2 ? mix(7, 14, ease(span(t, 1.3, 1.7))) : mix(14, 11, ease(span(t, 2.3, 2.9)));
    const cy = t < 1.3 ? mix(20, 13, ease(span(t, 0, 0.7))) : t < 2.2 ? mix(13, 6, ease(span(t, 1.3, 1.7))) : mix(6, 25, ease(span(t, 2.3, 2.9)));
    cursor(p, x + cx, y + cy);
  } else {
    p.a(0.35).frame(x, y, 20, 19, 1).frame(x, y + 22, 20, 6, 1);
    if (t < 7.8) post(mix(x, fx + 2, land), y + mix(0, 7, land) - Math.sin(land * Math.PI) * 4, Math.round(mix(20, 13, land)), 2);
    else post(fx + 2, y + 7, 13, 2);
  }
  if (away > 0) p.none().rect(fx + 2, y + 7, 13, 13 * away);
  // the reaction
  const like = t > 4.8 && t < 7.8;
  if (t > 4.2) (like ? p.b() : p.a(0.6)).rect(fx + 2, y + 21, 2, 1).rect(fx + 5, y + 21, 2, 1).rect(fx + 2, y + 22, 5, 1).rect(fx + 3, y + 23, 3, 1);
  if (t > 4.8 && t < 5.6) {
    p.none().rect(fx + 3, y + 9, 11, 10);
    p.b().art(HEART, fx + 4, y + 10);
  }
  if (like) for (let i = 0; i < 3; i++) {
    const v = span(t, 4.9 + i * 0.75, 6.9 + i * 0.75);
    if (v <= 0 || v >= 1) continue;
    p.b(1 - v * 0.5).art(['##.##', '#####', '#####', '.###.', '..#..'], fx + 18 + (i % 2), y + 19 - 18 * v);
  }
};

/* A shared ride: one car collects three people and the seats fill. */
const ride: Scene = (p, time) => {
  const k = p.w > 70 ? 2 : 1;
  const road = p.h - 5;
  const t = time % 12;
  const heights = [0.42, 0.62, 0.34, 0.8, 0.5, 0.92, 0.46, 0.7, 0.36, 0.76, 0.4, 0.86, 0.58];
  const drift = time * 3;
  for (let i = Math.floor(drift / 11) - 1; i * 11 - drift < p.w; i++) {
    const h = Math.round(heights[((i % 13) + 13) % 13] * (road - 4));
    const bx = Math.round(i * 11 - drift);
    for (let r = 0; r < h; r++) for (let c = 0; c < 9; c++) p.a(r % 4 === 2 && c % 3 === 1 ? 0.75 : 0.22).rect(bx + c, road - h + r, 1, 1);
  }
  p.none().rect(0, road - 1, p.w, 1).a().rect(0, road, p.w, 1);
  p.a(0.6);
  for (let i = 0; i < p.w + 9; i += 9) p.rect(i - (Math.floor(time * 16) % 9), road + 3, 5, 1);
  const legs = ease(span(t, 0, 2)) * 0.2 + ease(span(t, 2.7, 4.3)) * 0.22 + ease(span(t, 5, 6.6)) * 0.22 + ease(span(t, 7.3, 9.8)) * 0.7;
  const seats = [t > 2.4, t > 4.7, t > 7].filter(Boolean).length;
  const cx = Math.round(legs * p.w - 9 * k);
  [0.2, 0.42, 0.64].forEach((s, i) => {
    if (i < seats) return;
    const px = Math.round(s * p.w + 11 * k);
    const py = road - 8 * k;
    p.none().rect(px - 1, py - 1, 5 * k + 2, 8 * k + 1).b().art(PERSON, px, py, k);
  });
  const cy = road - 8 * k;
  p.none().rect(cx - 1, cy - 1, 18 * k + 2, 8 * k + 1).a().art(CAR, cx, cy, k);
  p.b().rect(cx + 3 * k, cy + 6 * k, k, k).rect(cx + 14 * k, cy + 6 * k, k, k);
  [6, 10, 12].slice(0, seats).forEach((s) => p.b().rect(cx + s * k, cy + k, k, 2 * k));
};

const invite: Scene = (p, time, params) => {
  if (params.quiet) return;
  const wide = p.w >= 120;
  const k = wide ? 2 : 1;
  const lines = ['DRAW YOUR', 'IDEA HERE'];
  const w = Math.max(...lines.map((l) => p.textWidth(l, k)));
  const x = Math.round((p.w - w) / 2);
  const y = Math.round((p.h - 17 * k) / 2);
  lines.forEach((l, i) => p.a().text(l, x, y + i * 10 * k, k));
  const v = (time % 4) / 4;
  const ux = x + w * ease(span(v, 0.1, 0.7));
  const uy = y + 19 * k + Math.sin(v * 20) * 1;
  p.b();
  for (let i = 0; i < ux - x; i++) p.rect(x + i, y + 19 * k + Math.round(Math.sin(i * 0.35)), 1, 1);
  cursor(p, ux, uy);
};

/* Answer copies fly in as paper and leave as checked results. */
const copies: Scene = (p, time) => {
  const mid = Math.round(p.w / 2);
  const cy = Math.round(p.h / 2);
  const wide = p.w > 70;
  const gate = 9;
  const reach = mid - gate - 6;
  const each = 1.5;
  for (let k = 0; k < 6; k++) {
    const u = ((time / each + k) % 6) / 6;
    const bob = Math.round(Math.sin(k * 2.1) * (wide ? 6 : 5) * (1 - span(Math.min(u, 1 - u) * 2, 0.6, 1)));
    const inside = u > 0.44 && u < 0.56;
    if (inside) continue;
    const before = u <= 0.44;
    const v = before ? ease(u / 0.44) : ease((u - 0.56) / 0.44);
    const x = Math.round(before ? mix(-12, mid - gate - 5, v) : mix(mid + gate - 6, mid + gate + reach + 14, v));
    const y = cy - 8 + bob;
    p.none().rect(x - 1, y - 1, 13, 17);
    if (before) {
      p.a().frame(x, y, 11, 15, 1).a(0.45);
      for (let r = 0; r < 5; r++) p.rect(x + 2, y + 3 + r * 2, r % 2 ? 5 : 7, 1);
    } else {
      p.a().rect(x, y, 11, 15);
      p.none().rect(x + 2, y + 11, 7, 1).rect(x + 2, y + 13, 5, 1).art(CHECK, x + 2, y + 3);
    }
  }
  const beat = (time / each) % 1;
  p.none().rect(mid - gate - 1, 0, gate * 2 + 2, p.h);
  p.b().frame(mid - gate, cy - 11, gate * 2, 23, 2);
  p.b().rect(mid - gate + 2, cy - 9 + Math.round(17 * ease(beat < 0.5 ? beat * 2 : 2 - beat * 2)), gate * 2 - 4, 2);
  p.a(0.35);
  for (let r = 0; r < 6; r++) p.rect(mid - 5, cy - 7 + r * 3, r % 3 === 1 ? 6 : 10, 1);
};

/* The agent's face: it looks around, blinks and talks. */
const agent: Scene = (p, time) => {
  const { x, y } = at(p, 15, 13);
  const t = time % 4;
  const look = t > 2.6 && t < 3.6 ? 1 : t > 0.6 && t < 1.4 ? -1 : 0;
  p.a().frame(x, y, 15, 13, 2).rect(x + 7, y - 2, 1, 2);
  const blink = t % 2 > 1.86;
  for (const e of [3, 9]) p.b().rect(x + e + look, y + (blink ? 5 : 3), 3, blink ? 1 : 3);
  const talk = time % 2.4 < 1.3;
  for (let i = 0; i < 7; i++) {
    const h = talk ? 1 + Math.round(Math.abs(Math.sin(time * 9 + i * 1.3)) * 1.4) : 1;
    p.a().rect(x + 4 + i, y + 9 - Math.floor(h / 2), 1, h);
  }
};

/* A rolling floor of small dots. Quiet, so whatever stands on it stays in front. */
const floor: Scene = (p, time) => {
  for (let x = 0; x < p.w; x++) {
    const top = p.h * 0.52 + Math.sin(x * 0.075 + time * 0.5) * p.h * 0.1 + Math.sin(x * 0.17 - time * 0.8) * p.h * 0.045;
    for (let y = Math.ceil(top); y < p.h; y++) p.a(y < top + 1 ? 0.7 : 0.22).rect(x, y, 1, 1);
  }
};

export const scenes = { hero, wireframe, ui, motion, website, automation, social, ride, invite, copies, agent, floor };
export type SceneName = keyof typeof scenes;

/* The moment that tells each story best, for people who prefer no motion. */
export const stills: Partial<Record<SceneName, number>> = { wireframe: 6, ui: 5.6, motion: 5.1, website: 2.6, automation: 3.4, social: 5.8 };
