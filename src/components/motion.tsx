'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as const;

/* Headlines rise word by word out of a mask the first time they enter. */
export function RevealText({
  text,
  as = 'h2',
  className = '',
  id,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(' ');
  return (
    <Tag
      id={id}
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: reduce ? 0 : 0.06 }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-top">
          <motion.span
            className="inline-block"
            variants={{
              hidden: reduce ? { y: 0 } : { y: '105%', rotate: 4 },
              show: { y: 0, rotate: 0, transition: { duration: 0.9, ease } },
            }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* Card stock being laid down on the table: a short drop with a settling tilt. */
export function Settle({
  children,
  className = '',
  delay = 0,
  tilt = 1.6,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  tilt?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 70, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.05, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Images drift slower than the page, so the sheet feels layered. */
export function Parallax({ children, className = '', distance = 40 }: { children: React.ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: reduce ? 1 : 1.08 }}>{children}</motion.div>
    </div>
  );
}

/* Thin lanyard-yellow reading progress under the nav. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-lanyard" />;
}

/* Fade and lift for small groups; staggered by index. */
export function Rise({ children, className = '', i = 0 }: { children: React.ReactNode; className?: string; i?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease, delay: i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

/* A left-to-right wipe, like a barcode passing under a scanner. */
export function Wipe({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.4, ease }}
    >
      {children}
    </motion.div>
  );
}
