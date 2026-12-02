'use client';

import { motion } from 'framer-motion';
import { useLoop } from './useLoop';

const route = 'M 40 250 C 90 250, 110 200, 160 200 S 230 120, 300 130 S 420 160, 470 90 S 560 40, 610 60';
const stops = [
  { x: 40, y: 250, label: 'Home' },
  { x: 300, y: 130, label: 'Pickup' },
  { x: 610, y: 60, label: 'Campus' },
];

/* Illustration in code: a city grid, a commute drawn across it, a car on the route. */
export default function Route() {
  const { ref, tick, reduce } = useLoop<HTMLDivElement>(5200);

  return (
    <div ref={ref} className="relative h-[340px] overflow-hidden rounded-[12px] bg-[#16211f]">
      <svg viewBox="0 0 650 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated map: a commute route from home through a pickup to campus">
        {/* City blocks */}
        {Array.from({ length: 9 }).map((_, c) =>
          Array.from({ length: 5 }).map((_, r) => (
            <rect key={`${c}-${r}`} x={c * 74 + 6} y={r * 66 + 6} width={62 - ((c + r) % 3) * 8} height={54 - ((c * r) % 2) * 10} rx="6" fill="#1e2b29" />
          )),
        )}
        {/* River */}
        <path d="M -10 300 C 120 280, 200 320, 330 290 S 520 250, 660 280" stroke="#22403b" strokeWidth="26" fill="none" />
        {/* Route */}
        <path d={route} stroke="rgba(242,197,61,0.18)" strokeWidth="10" fill="none" strokeLinecap="round" />
        <motion.path
          key={`r-${tick}`}
          d={route}
          stroke="var(--lanyard)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.6, ease: [0.45, 0, 0.25, 1] }}
        />
        {!reduce && (
          <motion.g key={`c-${tick}`} style={{ offsetPath: `path('${route}')`, offsetRotate: 'auto' } as React.CSSProperties} initial={{ offsetDistance: '0%' }} animate={{ offsetDistance: '100%' }} transition={{ duration: 3.6, ease: [0.45, 0, 0.25, 1] }}>
            <rect x="-10" y="-6" width="20" height="12" rx="4" fill="var(--stock)" />
            <rect x="2" y="-4" width="5" height="8" rx="1.5" fill="#16211f" />
          </motion.g>
        )}
        {stops.map((s, i) => (
          <motion.g key={`${s.label}-${tick}`} initial={reduce ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduce ? 0 : 0.2 + i * 1.5, type: 'spring', stiffness: 260, damping: 14 }} style={{ transformOrigin: `${s.x}px ${s.y}px` }}>
            <circle cx={s.x} cy={s.y} r="11" fill="var(--lanyard)" />
            <circle cx={s.x} cy={s.y} r="4" fill="#16211f" />
            <text x={s.x} y={s.y - 20} textAnchor="middle" fill="var(--stock)" fontSize="15" fontWeight="600" fontFamily="var(--font-body)">
              {s.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
