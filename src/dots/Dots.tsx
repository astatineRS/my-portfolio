'use client';

import { useEffect, useRef } from 'react';
import { Board, type Theme } from './board';
import type { Params, SceneName } from './scenes';

type Props = {
  scene: SceneName;
  label: string;
  /* How many discs across. */
  cols: number;
  /* Discs across on narrow screens. */
  colsSmall?: number;
  /* The fewest rows the scene needs, and the same for narrow screens. */
  rows?: number;
  rowsSmall?: number;
  theme?: Theme;
  params?: Params;
  className?: string;
  /* Lets the visitor draw. */
  paint?: boolean;
  onReady?: (b: Board | null) => void;
  onPaint?: () => void;
};

/* One flip-dot board. It only runs while it is on screen. */
export default function Dots({ scene, label, cols, colsSmall, rows, rowsSmall, theme, params, className = '', paint = false, onReady, onPaint }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cb = useRef({ onReady, onPaint });
  cb.current = { onReady, onPaint };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;
    const board = new Board(el, { scene, cols: small && colsSmall ? colsSmall : cols, rows: small ? rowsSmall : rows, theme, params, reduced });
    board.resize();
    cb.current.onReady?.(board);
    const size = new ResizeObserver(() => board.resize());
    size.observe(el);
    let seen = false;
    const run = () => (seen && !document.hidden ? board.start() : board.stop());
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    }, { rootMargin: '80px' });
    view.observe(el);
    document.addEventListener('visibilitychange', run);

    let last: { x: number; y: number } | null = null;
    let down = false;
    const hover = (e: PointerEvent) => {
      if (paint && (down || e.pointerType === 'mouse')) {
        if (!down) return;
        last = board.draw(last, e.clientX, e.clientY);
      } else if (!reduced && e.pointerType === 'mouse') board.touch(e.clientX, e.clientY);
    };
    const press = (e: PointerEvent) => {
      if (paint) {
        down = true;
        el.setPointerCapture(e.pointerId);
        last = board.draw(null, e.clientX, e.clientY);
        cb.current.onPaint?.();
      } else board.ring(e.clientX, e.clientY);
    };
    const lift = () => {
      down = false;
      last = null;
    };
    // Listen on the parent, so text laid over a board does not block it.
    const host = paint ? el : (el.closest<HTMLElement>('[data-board]') ?? el);
    host.addEventListener('pointermove', hover);
    host.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', lift);
    window.addEventListener('pointercancel', lift);
    return () => {
      board.stop();
      size.disconnect();
      view.disconnect();
      document.removeEventListener('visibilitychange', run);
      host.removeEventListener('pointermove', hover);
      host.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', lift);
      window.removeEventListener('pointercancel', lift);
      cb.current.onReady?.(null);
    };
  }, [scene, cols, colsSmall, rows, rowsSmall, theme, params, paint]);

  return <canvas ref={ref} role="img" aria-label={label} className={`block h-full w-full ${paint ? 'cursor-crosshair touch-pan-y' : ''} ${className}`} />;
}
