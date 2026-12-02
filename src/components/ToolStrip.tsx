'use client';

import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion';
import { tools } from '@/content';

/* Every tool I use daily, drifting left. Scrolling speeds it up or reverses it. */
export default function ToolStrip() {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const factor = useTransform(velocity, [-1500, 0, 1500], [-4, 1, 5], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    const move = dir.current * -1.4 * (delta / 1000) * Math.max(1, Math.abs(f));
    base.set(base.get() + move);
  });

  const row = [...tools, ...tools];

  return (
    <section aria-label="Tools I use every day" className="relative border-y border-line bg-field-deep py-7">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-24 bg-gradient-to-r from-field-deep to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-24 bg-gradient-to-l from-field-deep to-transparent" />
      <div className="overflow-hidden">
        <motion.ul style={{ x }} className="flex w-max items-center gap-3">
          {row.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              aria-hidden={i >= tools.length}
              className="group flex shrink-0 items-center gap-3 rounded-full bg-field-raise/70 py-2 pl-2 pr-5 shadow-[inset_0_0_0_1px_var(--line)] transition-colors duration-300 hover:bg-field-raise"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-field-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.logo} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain transition-transform duration-500 ease-out group-hover:scale-110" />
              </span>
              <span className="text-[15px] font-medium text-stock">{t.name}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
