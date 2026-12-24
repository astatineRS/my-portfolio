// A 5 by 7 dot font, one byte per column, lowest bit at the top.
const raw =
  'A7C1211127C B7F49494936 C3E41414122 D7F4141413E E7F49494941 F7F09090901 G3E41415173 H7F0808087F I00417F4100 J2040413F01 K7F08142241 L7F40404040 M7F021C027F N7F0408107F O3E4141413E P7F09090906 Q3E4151215E R7F09192946 S2649494932 T03017F0103 U3F4040403F V1F2040201F W3F4038403F X6314081463 Y0304780403 Z6159494D43 03E5149453E 100427F4000 27249494946 32141494D33 41814127F10 52745454539 63C4A494931 74121110907 83649494936 94649492 91E';

const glyphs: Record<string, number[]> = { ' ': [0, 0, 0], '.': [0x60, 0x60], '!': [0x5f], "'": [0x07] };
raw
  .replace('94649492 91E', '9464949291E')
  .split(' ')
  .forEach((g) => {
    glyphs[g[0]] = (g.slice(1).match(/../g) ?? []).map((h) => parseInt(h, 16));
  });

export const textWidth = (s: string, k = 1) => s.split('').reduce((w, ch) => w + ((glyphs[ch]?.length ?? 0) + 1) * k, 0) - k;

export function dotText(put: (x: number, y: number, w: number, h: number) => void, s: string, x: number, y: number, k = 1) {
  for (const ch of s) {
    const g = glyphs[ch] ?? [];
    g.forEach((col, i) => {
      for (let r = 0; r < 7; r++) if ((col >> r) & 1) put(x + i * k, y + r * k, k, k);
    });
    x += (g.length + 1) * k;
  }
}
