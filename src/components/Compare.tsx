'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/* Wireframe and final UI in one phone. Scrolling uncovers the UI; dragging takes over. */
export default function Compare({ wire, ui, label }: { wire: string; ui: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const held = useRef(false);
  const pos = useMotionValue(50);
  const [value, setValue] = useState(50);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const byScroll = useTransform(scrollYProgress, [0, 1], [92, 30]);

  useMotionValueEvent(byScroll, 'change', (v) => {
    if (!held.current && !reduce) pos.set(v);
  });

  const clipPath = useMotionTemplate`inset(0 0 0 ${pos}%)`;
  const x = useMotionTemplate`${pos}%`;

  return (
    <figure>
      <div ref={ref} className="relative overflow-hidden rounded-[26px] bg-[#050706] p-[6px] shadow-[inset_0_0_0_1.5px_rgba(238,241,236,0.3),0_30px_50px_-24px_rgba(0,0,0,0.9)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-lanyard">
        <div className="relative aspect-[520/1117] overflow-hidden rounded-[20px]">
          <Image src={wire} alt={`${label}, wireframe`} fill sizes="260px" className="object-cover object-top" />
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <Image src={ui} alt={`${label}, final design`} fill sizes="260px" className="object-cover object-top" />
          </motion.div>
          <motion.div aria-hidden="true" style={{ x }} className="pointer-events-none absolute inset-0">
            <span className="absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 bg-lanyard" />
            <span className="absolute left-0 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lanyard text-[15px] font-bold text-ink">↔</span>
          </motion.div>
          <input
            type="range"
            min={0}
            max={100}
            value={value}
            aria-label={`${label}: compare wireframe and final design`}
            onPointerDown={() => setValue(Math.round(pos.get()))}
            onFocus={() => !held.current && setValue(Math.round(pos.get()))}
            onChange={(e) => {
              held.current = true;
              const v = Number(e.target.value);
              setValue(v);
              pos.set(v);
            }}
            className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
      </div>
      <figcaption className="mt-3 w-fit rounded-full bg-field-deep px-2.5 py-1 text-[13px] font-medium leading-snug text-stock">{label}</figcaption>
    </figure>
  );
}
