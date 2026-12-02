'use client';

import { motion } from 'framer-motion';
import { useLoop } from './useLoop';

const steps = ['Open app', 'Verify campus', 'Plan commute', 'Get matched', 'Ride', 'Rate'];

/* A user flow drawn node by node, the way I map a journey before any UI. */
export default function Flow() {
  const { ref, tick, reduce } = useLoop<HTMLDivElement>(900);
  const at = reduce ? steps.length : tick % (steps.length + 3);

  return (
    <div ref={ref} className="relative h-[340px]">
      <ol className="relative z-[1] flex h-full flex-col justify-between py-1">
        {steps.map((s, i) => {
          const on = i < at;
          return (
            <li key={s} className="flex items-center gap-3">
              <motion.span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold"
                animate={{
                  backgroundColor: on ? 'var(--lanyard)' : 'rgba(0,0,0,0)',
                  color: on ? 'var(--ink)' : 'var(--mist)',
                  boxShadow: on ? '0 0 0 0px var(--line)' : 'inset 0 0 0 1px var(--line)',
                  scale: i === at - 1 ? 1.15 : 1,
                }}
                transition={{ duration: 0.35 }}
              >
                {i + 1}
              </motion.span>
              <motion.span
                className="rounded-[8px] px-3 py-1.5 text-[14px] font-semibold"
                animate={{ opacity: on ? 1 : 0.35, x: on ? 0 : -6, backgroundColor: i === at - 1 ? 'var(--field-raise)' : 'rgba(0,0,0,0)' }}
                transition={{ duration: 0.35 }}
              >
                <span className="text-stock">{s}</span>
              </motion.span>
            </li>
          );
        })}
      </ol>
      <div aria-hidden="true" className="absolute bottom-5 left-[15px] top-5 w-[2px] bg-line">
        <motion.div
          className="w-full origin-top bg-lanyard"
          style={{ height: '100%' }}
          animate={{ scaleY: Math.min(Math.max(at - 1, 0), steps.length - 1) / (steps.length - 1) }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
