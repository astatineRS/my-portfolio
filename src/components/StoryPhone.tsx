'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

type Screen = { src: string; caption: string };
const SECONDS = 4;

/* A phone you can turn, playing app screens as stories. Tap its sides, use the arrow keys or pick a line. */
export default function StoryPhone({ screens, list = false }: { screens: Screen[]; list?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [now, setNow] = useState(0);
  const [was, setWas] = useState(0);
  const [held, setHeld] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 16 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-34, 14]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [12, -10]), spring);
  const shine = useTransform(rotateY, [-34, 14], [115, -15]);
  const glare = useMotionTemplate`linear-gradient(105deg, transparent ${useTransform(shine, (v) => v - 22)}%, rgba(255,255,255,0.2) ${shine}%, transparent ${useTransform(shine, (v) => v + 14)}%)`;

  const go = (i: number) => {
    setWas(now);
    setNow((i + screens.length) % screens.length);
  };
  const bar = (i: number) =>
    i < now ? (
      <span className="block h-full bg-lanyard" />
    ) : i > now ? null : reduce ? (
      <span className="block h-full bg-lanyard" />
    ) : (
      <span
        key={now}
        className="story-bar block h-full origin-left bg-lanyard"
        style={{ animationDuration: `${SECONDS}s`, animationPlayState: seen && !held ? 'running' : 'paused' }}
        onAnimationEnd={() => go(now + 1)}
      />
    );

  return (
    <div ref={root} className={list ? 'grid items-center gap-12 lg:grid-cols-2 lg:gap-16' : ''}>
      <div
        className="mx-auto w-full max-w-[420px] py-6"
        style={{ perspective: 1300 }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== 'mouse') return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width - 0.5);
          py.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
          setHeld(false);
        }}
      >
        <motion.div
          role="group"
          tabIndex={0}
          aria-roledescription="story"
          aria-label={`SYINQ app, screen ${now + 1} of ${screens.length}: ${screens[now].caption}. Use the arrow keys to move.`}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(now + 1);
            else if (e.key === 'ArrowLeft') go(now - 1);
            else return;
            e.preventDefault();
          }}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative mx-auto aspect-[560/1211] w-[min(272px,72vw)] rounded-[44px]"
        >
          {/* Stacked slices give the body its thickness. */}
          {Array.from({ length: 9 }, (_, k) => (
            <span
              key={k}
              aria-hidden="true"
              className="absolute -inset-[9px] rounded-[52px]"
              style={{ transform: `translateZ(${-k * 2.2}px)`, background: k === 0 ? '#050706' : k === 1 || k === 8 ? '#c3cbc6' : '#7d8783' }}
            />
          ))}
          <span aria-hidden="true" className="absolute -inset-[7px] rounded-[50px] shadow-[inset_0_0_0_1.5px_rgba(238,241,236,0.55)]" style={{ transform: 'translateZ(0.5px)' }} />
          <div className="absolute inset-0 overflow-hidden rounded-[43px] bg-[#0d1514]" style={{ transform: 'translateZ(1px)' }}>
            <Image src={screens[was].src} alt="" fill sizes="300px" className="object-cover object-top" />
            <div key={now} className={was === now ? 'absolute inset-0' : 'swap-in absolute inset-0'}>
              <Image src={screens[now].src} alt={`SYINQ app: ${screens[now].caption}`} fill sizes="300px" className="object-cover object-top" />
            </div>
            <Image src={screens[(now + 1) % screens.length].src} alt="" fill loading="eager" sizes="300px" className="opacity-0" />
            <motion.span aria-hidden="true" style={{ backgroundImage: glare }} className="pointer-events-none absolute inset-0" />
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                tabIndex={-1}
                aria-label={d < 0 ? 'Previous screen' : 'Next screen'}
                onPointerDown={() => setHeld(true)}
                onPointerUp={() => setHeld(false)}
                onPointerCancel={() => setHeld(false)}
                onClick={() => go(now + d)}
                className={`absolute inset-y-0 w-1/2 ${d < 0 ? 'left-0' : 'right-0'}`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {list ? (
        <ol className="border-t border-line">
          {screens.map((s, i) => (
            <li key={s.src} className="relative border-b border-line">
              <button
                type="button"
                aria-current={i === now ? 'step' : undefined}
                onClick={() => go(i)}
                className={`w-full py-3.5 text-left text-[17px] font-medium transition-colors duration-200 md:text-[19px] ${i === now ? 'text-stock' : 'text-mist hover:text-stock'}`}
              >
                {s.caption}
              </button>
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[2px] overflow-hidden">
                {i === now && bar(i)}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mx-auto max-w-[272px]">
          <div aria-hidden="true" className="flex gap-1.5">
            {screens.map((s, i) => (
              <span key={s.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-field-raise">
                {bar(i)}
              </span>
            ))}
          </div>
          <p className="mt-3 text-center text-[15px] text-mist">{screens[now].caption}</p>
        </div>
      )}
    </div>
  );
}
