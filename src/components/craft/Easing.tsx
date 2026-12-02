'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLoop } from './useLoop';

/* Why motion feels right: the same move, linear versus the expo-out curve I use. */
export default function Easing() {
  const { ref, tick, reduce } = useLoop<HTMLDivElement>(2200);
  const end = reduce ? true : tick % 2 === 1;
  const track = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(200);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex h-[340px] flex-col justify-between">
      <svg viewBox="0 0 100 100" className="h-[170px] w-[170px]" aria-hidden="true">
        <rect x="0.5" y="0.5" width="99" height="99" rx="4" fill="none" stroke="var(--line)" />
        <path d="M 8 92 L 92 8" stroke="var(--mist)" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
        <motion.path
          d="M 8 92 C 21.4 8, 33.2 8, 92 8"
          stroke="var(--lanyard)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4 }}
        />
      </svg>
      <div ref={track} className="space-y-4">
        {[
          { label: 'linear', ease: 'linear' as const, colour: 'var(--mist)' },
          { label: 'expo out', ease: [0.16, 1, 0.3, 1] as [number, number, number, number], colour: 'var(--lanyard)' },
        ].map((r) => (
          <div key={r.label}>
            <div className="relative h-7 rounded-full shadow-[inset_0_0_0_1px_var(--line)]">
              <motion.span
                className="absolute top-1 h-5 w-5 rounded-full"
                style={{ background: r.colour, left: 4 }}
                animate={{ x: end ? w - 28 : 0 }}
                transition={{ duration: 1.2, ease: r.ease }}
              />
            </div>
            <p className="data mt-1.5 text-[11.5px] text-mist">{r.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
