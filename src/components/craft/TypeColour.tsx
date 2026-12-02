'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useLoop } from './useLoop';

// Real palettes from client systems on this page.
const systems = [
  { name: '3Tattava', type: 'Earthy, premium', colours: ['#24160b', '#7a4a1e', '#b8862f', '#e2b866', '#f3e9d6'] },
  { name: 'SYINQ', type: 'Trust, daylight', colours: ['#0b1b3a', '#1d5cff', '#5f95ff', '#dce8ff', '#ffffff'] },
  { name: 'Freekey AI', type: 'Night study', colours: ['#0e0820', '#2a1660', '#6b3cf5', '#a98bff', '#efeaff'] },
];

/* Variable type breathing across its axes while client palettes rotate underneath. */
export default function TypeColour() {
  const { ref, tick, reduce } = useLoop<HTMLDivElement>(2600);
  const sys = systems[tick % systems.length];

  return (
    <div ref={ref} className="flex h-[340px] flex-col justify-between">
      <motion.p
        aria-hidden="true"
        className="text-[118px] font-extrabold leading-none text-stock"
        style={{ fontFamily: 'var(--font-display)' }}
        animate={reduce ? undefined : { fontVariationSettings: ["'wdth' 75, 'opsz' 96", "'wdth' 100, 'opsz' 96", "'wdth' 75, 'opsz' 96"], fontWeight: [800, 300, 800] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Aa
      </motion.p>
      <div>
        <div className="flex h-14 overflow-hidden rounded-[10px]">
          {sys.colours.map((c, i) => (
            <motion.div key={i} className="flex-1" animate={{ backgroundColor: c }} transition={{ duration: 0.7, delay: i * 0.06 }} />
          ))}
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <AnimatePresence mode="wait">
            <motion.p key={sys.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="font-semibold text-stock">
              {sys.name}
            </motion.p>
          </AnimatePresence>
          <p className="data text-[12px] text-mist">{sys.colours[2]}</p>
        </div>
      </div>
    </div>
  );
}
