'use client';

import { motion } from 'framer-motion';
import { useLoop } from './useLoop';

// Affinity mapping, re-enacted with the kind of things commuters told us at SYINQ.
const notes = [
  { t: 'A cab to work costs more than my lunch', g: 0 },
  { t: 'I would split if I knew who was going', g: 0 },
  { t: 'Autos overcharge after dark', g: 0 },
  { t: 'My parents want to know who I ride with', g: 1 },
  { t: 'Only with people from a place I know', g: 1 },
  { t: 'I need to see a real profile first', g: 1 },
  { t: 'Classes end at different times', g: 2 },
  { t: 'I leave at 8:30 every single day', g: 2 },
  { t: 'Plans change last minute', g: 2 },
];
const groups = ['Cost', 'Trust', 'Timing'];
const tints = ['#f2d43d', '#eef1ec', '#b9d3c9'];
// Scattered positions, as stuck on the wall after interviews.
const scatter = [
  [4, 8], [52, 4], [30, 30], [68, 32], [8, 52], [44, 58], [70, 62], [22, 78], [56, 82],
];

export default function Research() {
  const { ref, tick } = useLoop<HTMLDivElement>(3600);
  const clustered = tick % 2 === 1;

  return (
    <div ref={ref} className="relative h-[470px] sm:h-[420px]">
      {groups.map((g, i) => (
        <motion.p
          key={g}
          className="display-wide absolute top-1 text-[15px] font-bold text-stock"
          style={{ left: `${3 + i * 33.4}%` }}
          animate={{ opacity: clustered ? 1 : 0, y: clustered ? 0 : -8 }}
          transition={{ duration: 0.5, delay: clustered ? 0.5 : 0 }}
        >
          {g}
        </motion.p>
      ))}
      {notes.map((n, i) => {
        const row = notes.slice(0, i).filter((m) => m.g === n.g).length;
        const [sx, sy] = scatter[i];
        const x = clustered ? 3 + n.g * 33.4 : sx;
        const y = clustered ? 10 + row * 29 : sy;
        return (
          <motion.div
            key={n.t}
            className="absolute w-[30%] rounded-[6px] p-2.5 text-[12.5px] font-medium leading-snug text-ink shadow-[0_10px_18px_-12px_rgba(0,0,0,0.6)] sm:p-3 sm:text-[13.5px]"
            style={{ background: tints[n.g] }}
            animate={{ left: `${x}%`, top: `${y}%`, rotate: clustered ? 0 : ((i * 37) % 9) - 4 }}
            transition={{ type: 'spring', stiffness: 70, damping: 14, delay: i * 0.04 }}
          >
            {n.t}
          </motion.div>
        );
      })}
    </div>
  );
}
