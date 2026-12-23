'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { ArrowsClockwise, SealCheck } from '@phosphor-icons/react';
import Barcode from './Barcode';
import { contact } from '@/content';

const mrz = ['IDIND<SHUKLA<<RAUNAK<<<<<<<<<<<<<<<<<<', 'SYINQ<<FOUNDER<<DESIGNER<<AGENTS<<<<<<<'];

export default function IdCard() {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });

  // The card swings on its lanyard when the page scrolls.
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const swing = useSpring(useTransform(vel, [-2500, 0, 2500], reduce ? [0, 0, 0] : [7, 0, -7]), { stiffness: 60, damping: 7, mass: 0.8 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div className="relative mx-auto w-full max-w-[400px]" style={{ perspective: 1400 }}>
      {/* Lanyard strap dropping from the top of the viewport */}
      <div aria-hidden="true" className="absolute -top-[96px] left-1/2 h-[112px] w-[34px] lg:-top-[220px] lg:h-[236px] -translate-x-1/2">
        <div className="mx-auto h-full w-[26px] rounded-b-sm bg-lanyard" style={{ boxShadow: 'inset -6px 0 0 rgba(0,0,0,0.12)' }} />
        <div className="absolute -bottom-2 left-1/2 h-5 w-10 -translate-x-1/2 rounded-md bg-[#9aa7a3] shadow-[inset_0_-3px_0_rgba(0,0,0,0.25)]" />
      </div>

      <motion.div
        initial={reduce ? false : { y: -140, rotate: -6, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 70, damping: 11, mass: 1.1, delay: 0.15 }}
        style={{ transformOrigin: '50% -40px' }}
      >
        <motion.div style={{ rotate: swing, transformOrigin: '50% -60px' }}>
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
          className="relative"
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative aspect-[5/7.6]"
          >
            {/* Front */}
            <div className="stock absolute inset-0 flex flex-col overflow-hidden p-4 [backface-visibility:hidden] sm:p-5">
              <div className="punch mx-auto mb-4" />
              <div className="flex items-baseline justify-between text-ink">
                <span className="display text-[22px] font-extrabold leading-none tracking-tight">RAUNAK SHUKLA</span>
                <span className="data text-[10px] text-ink-soft">NOIDA, IN</span>
              </div>
              <div className="relative mt-3 flex-1 overflow-hidden rounded-[10px] bg-[#2f3e3b]">
                <Image
                  src="/raunak.jpg"
                  alt="Raunak Shukla, smiling, in a black and cream varsity jacket against a teal backdrop"
                  fill
                  priority
                  sizes="(max-width: 640px) 86vw, 380px"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-ink">
                <div>
                  <dt className="data text-[11px] text-ink-soft">Role</dt>
                  <dd className="text-[13px] font-semibold leading-tight">Co-founder and CEO, SYINQ</dd>
                </div>
                <div>
                  <dt className="data text-[11px] text-ink-soft">Practice</dt>
                  <dd className="text-[13px] font-semibold leading-tight">Product, web, AI automation, social</dd>
                </div>
                <div>
                  <dt className="data text-[11px] text-ink-soft">Works with</dt>
                  <dd className="text-[13px] font-semibold leading-tight">AI agents and automation</dd>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <dt className="data text-[11px] text-ink-soft">Status</dt>
                    <dd className="flex items-center gap-1 text-[13px] font-semibold leading-tight">
                      <SealCheck size={16} weight="fill" className="text-[#7d5c00]" aria-hidden="true" /> Available
                    </dd>
                  </div>
                </div>
              </dl>
              <div className="mt-4 border-t border-ink/15 pt-2.5">
                {mrz.map((line) => (
                  <p key={line} aria-hidden="true" className="data overflow-hidden whitespace-nowrap text-[11px] leading-[1.45] tracking-[0.06em] text-ink/80">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Back */}
            <div className="stock absolute inset-0 flex flex-col p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <div className="punch mx-auto mb-6" />
              <p className="display text-[34px] font-extrabold leading-[0.95] text-ink">If found, say hello.</p>
              <p className="mt-3 text-[15px] leading-snug text-ink-soft">I reply to every email about products, websites and SYINQ.</p>
              <a href={`mailto:${contact.email}`} className="data mt-6 break-all text-[15px] font-semibold text-ink underline">
                {contact.email}
              </a>
              <ul className="mt-5 space-y-2 text-[15px] font-semibold text-ink">
                <li><a className="underline" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a className="underline" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a className="underline" href={contact.behance} target="_blank" rel="noopener noreferrer">Behance</a></li>
              </ul>
              <div className="mt-auto text-ink">
                <Barcode value={contact.email} height={54} className="w-full" />
                <p className="data mt-1.5 text-[10px] tracking-[0.2em] text-ink-soft">RSWORKS.IN@GMAIL.COM</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
        </motion.div>
      </motion.div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="mx-auto mt-5 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-mist transition-colors hover:text-stock"
      >
        <ArrowsClockwise size={16} aria-hidden="true" />
        {flipped ? 'Show the front' : 'Flip the card'}
      </button>
    </div>
  );
}
