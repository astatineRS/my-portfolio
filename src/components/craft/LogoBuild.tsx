'use client';

import { motion } from 'framer-motion';
import { useLoop } from './useLoop';

const ease = [0.16, 1, 0.3, 1] as const;

/* A mark constructed live: guides first, then the stroke, then the guides fall away. */
export default function LogoBuild() {
  const { ref, tick, reduce } = useLoop<HTMLDivElement>(1500);
  const phase = reduce ? 3 : tick % 5; // 0 guides, 1 circles, 2 stroke, 3 hold, 4 reset
  const guides = phase >= 0 && phase < 3;
  const circles = phase >= 1;
  const stroke = phase >= 2 && phase < 4;

  return (
    <div ref={ref} className="flex h-[340px] items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-[260px] w-[260px]" role="img" aria-label="An S monogram built from two circles on a construction grid">
        {[20, 35, 50, 65, 80].map((v) => (
          <g key={v}>
            <motion.line x1={v} y1="8" x2={v} y2="92" stroke="var(--line)" strokeWidth="0.3" animate={{ pathLength: guides ? 1 : 0, opacity: guides ? 1 : 0 }} transition={{ duration: 0.8, ease }} />
            <motion.line x1="8" y1={v} x2="92" y2={v} stroke="var(--line)" strokeWidth="0.3" animate={{ pathLength: guides ? 1 : 0, opacity: guides ? 1 : 0 }} transition={{ duration: 0.8, ease }} />
          </g>
        ))}
        {[35, 65].map((cy) => (
          <motion.circle
            key={cy}
            cx="50"
            cy={cy}
            r="15"
            fill="none"
            stroke="var(--mist)"
            strokeWidth="0.4"
            strokeDasharray="1.5 1.5"
            animate={{ pathLength: circles && phase < 4 ? 1 : 0, opacity: circles && phase < 3 ? 1 : phase === 3 ? 0.15 : 0 }}
            transition={{ duration: 0.9, ease }}
          />
        ))}
        <motion.path
          d="M 63 25 A 15 15 0 1 0 50 50 A 15 15 0 1 1 37 75"
          fill="none"
          stroke="var(--lanyard)"
          strokeWidth="9"
          strokeLinecap="round"
          animate={{ pathLength: stroke ? 1 : 0 }}
          transition={{ duration: 1.1, ease }}
        />
        <motion.circle cx="63" cy="25" r="2" fill="var(--stock)" animate={{ opacity: phase === 1 ? 1 : 0 }} />
        <motion.circle cx="37" cy="75" r="2" fill="var(--stock)" animate={{ opacity: phase === 1 ? 1 : 0 }} />
      </svg>
    </div>
  );
}
