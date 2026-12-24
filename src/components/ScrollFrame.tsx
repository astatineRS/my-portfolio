'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/* A long page screenshot inside a browser frame. With a mouse, hover or focus scrolls it.
   On touch screens it moves with the page instead, since there is nothing to hover. */
export default function ScrollFrame({
  src,
  alt,
  height = 440,
  label,
  sizes = '(max-width: 1024px) 100vw, 640px',
}: {
  src: string;
  alt: string;
  height?: number;
  label: string;
  sizes?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const shot = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [touch, setTouch] = useState(false);
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start 65%', 'end 25%'] });
  const y = useTransform(scrollYProgress, (p) => {
    if (!touch || reduce || !shot.current) return 0;
    return -p * Math.max(0, Math.min(shot.current.offsetHeight - height, height * 1.5));
  });

  useEffect(() => {
    const q = window.matchMedia('(hover: none)');
    const sync = () => setTouch(q.matches);
    sync();
    q.addEventListener('change', sync);
    return () => q.removeEventListener('change', sync);
  }, []);

  return (
    <div
      ref={frame}
      className="scroll-frame group overflow-hidden rounded-[12px] bg-field-raise"
      tabIndex={0}
      role="group"
      aria-label={`${label}. Hover or focus to scroll the full page.`}
      style={{ ['--frame-h' as string]: `${height}px` }}
    >
      <div className="flex h-8 items-center gap-1.5 px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-stock/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-stock/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-stock/25" />
        <span className="data ml-3 truncate text-[11px] text-stock/60">{label}</span>
      </div>
      <div className="relative overflow-hidden" style={{ height }}>
        <motion.div ref={shot} style={{ y }}>
          <Image src={src} alt={alt} width={1100} height={6400} sizes={sizes} className="scroll-shot h-auto w-full" />
        </motion.div>
      </div>
    </div>
  );
}
