import { dotText, textWidth } from './font';

const A = (v: number) => `rgb(${Math.round(v * 255)},0,0)`;
const B = (v: number) => `rgb(0,${Math.round(v * 255)},0)`;

/* Draws on a tiny canvas where one pixel is one disc. Red is the first colour, green the second. */
export class Pen {
  readonly canvas = document.createElement('canvas');
  readonly g = this.canvas.getContext('2d', { willReadFrequently: true })!;
  w = 0;
  h = 0;

  resize(w: number, h: number) {
    this.canvas.width = this.w = w;
    this.canvas.height = this.h = h;
  }
  clear() {
    this.g.fillStyle = '#000';
    this.g.fillRect(0, 0, this.w, this.h);
    this.a();
  }
  pixels() {
    return this.g.getImageData(0, 0, this.w, this.h).data;
  }
  a(v = 1) {
    this.g.fillStyle = A(v);
    return this;
  }
  b(v = 1) {
    this.g.fillStyle = B(v);
    return this;
  }
  none() {
    this.g.fillStyle = '#000';
    return this;
  }
  rect = (x: number, y: number, w: number, h: number) => {
    this.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    return this;
  };
  /* A one-disc outline with clipped corners. */
  frame(x: number, y: number, w: number, h: number, r = 1) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);
    this.rect(x + r, y, w - 2 * r, 1).rect(x + r, y + h - 1, w - 2 * r, 1).rect(x, y + r, 1, h - 2 * r).rect(x + w - 1, y + r, 1, h - 2 * r);
    for (let k = 1; k < r; k++) this.rect(x + k, y + r - k, 1, 1).rect(x + w - 1 - k, y + r - k, 1, 1).rect(x + k, y + h - 1 - r + k, 1, 1).rect(x + w - 1 - k, y + h - 1 - r + k, 1, 1);
    return this;
  }
  line(x0: number, y0: number, x1: number, y1: number, part = 1, gap = 0) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n * part; i++) if (!gap || i % (gap + 1) !== gap) this.rect(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 1, 1);
    return this;
  }
  disc(x: number, y: number, r: number) {
    for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (i * i + j * j <= r * r + r * 0.8) this.rect(x + i, y + j, 1, 1);
    return this;
  }
  text(s: string, x: number, y: number, k = 1) {
    dotText(this.rect, s, Math.round(x), Math.round(y), k);
    return this;
  }
  textWidth = textWidth;
  art(rows: string[], x: number, y: number, k = 1) {
    rows.forEach((row, j) => row.split('').forEach((ch, i) => ch !== ' ' && ch !== '.' && this.rect(Math.round(x) + i * k, Math.round(y) + j * k, k, k)));
    return this;
  }
}
