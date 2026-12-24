'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { dur, ease, follow, stagger } from '@/timing';


/* A heading. The dot boards carry the motion, so text is simply there. */
export function RevealText({ text, as: Tag = 'h2', className = '', id }: { text: string; as?: 'h1' | 'h2' | 'h3'; className?: string; id?: string }) {
  return (
    <Tag id={id} className={className}>
      {text}
    </Tag>
  );
}

export function Settle({ children, className = '' }: { children: React.ReactNode; className?: string; delay?: number; tilt?: number }) {
  return <div className={className}>{children}</div>;
}

/* Thin lanyard-yellow reading progress under the nav. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, follow);
  return <motion.div aria-hidden="true" style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-lanyard" />;
}

/* Fade and lift for small groups; staggered by index. */
export function Rise({ children, className = '', i = 0 }: { children: React.ReactNode; className?: string; i?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: dur.enter, ease, delay: Math.min(i, 5) * stagger }}
    >
      {children}
    </motion.div>
  );
}
