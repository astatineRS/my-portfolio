'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CaretLeft, CaretRight, Lock } from '@phosphor-icons/react';
import { liveSites } from '@/content';

const STAY = 7600;

/* A browser that visits the live sites: it types the address, loads the page and scrolls it. */
export default function SiteBrowser() {
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [now, setNow] = useState(0);
  const [was, setWas] = useState(0);
  const [typed, setTyped] = useState(liveSites[0].label.length);
  const [held, setHeld] = useState(false);
  const site = liveSites[now];

  const go = (i: number) => {
    const next = (i + liveSites.length) % liveSites.length;
    if (next === now) return;
    setWas(now);
    setNow(next);
    setTyped(reduce ? liveSites[next].label.length : 0);
  };

  useEffect(() => {
    if (typed >= site.label.length) return;
    const t = setTimeout(() => setTyped((n) => n + 1), 32);
    return () => clearTimeout(t);
  }, [typed, site.label.length]);

  useEffect(() => {
    if (!seen || held || reduce) return;
    const t = setTimeout(() => go(now + 1), STAY);
    return () => clearTimeout(t);
  });

  const ready = typed >= site.label.length;
  const icon = 'flex h-9 w-9 items-center justify-center rounded-full text-mist transition-colors duration-200 hover:bg-field-raise hover:text-stock';

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="overflow-hidden rounded-[14px] bg-field-deep shadow-[inset_0_0_0_1px_var(--line)]"
    >
      <div role="tablist" aria-label="Live websites" className="flex gap-1 overflow-x-auto px-2 pt-2 [scrollbar-width:none]">
        {liveSites.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={i === now}
            onClick={() => go(i)}
            className={`shrink-0 rounded-t-[10px] px-4 py-2.5 text-[13px] font-semibold transition-colors duration-200 ${i === now ? 'bg-field-raise text-stock' : 'text-mist hover:text-stock'}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="relative flex items-center gap-1 bg-field-raise px-2 py-2">
        <button type="button" aria-label="Previous site" onClick={() => go(now - 1)} className={icon}>
          <CaretLeft size={17} weight="bold" />
        </button>
        <button type="button" aria-label="Next site" onClick={() => go(now + 1)} className={icon}>
          <CaretRight size={17} weight="bold" />
        </button>
        <p aria-hidden="true" className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-field px-4 py-2 text-[14px] text-stock">
          <Lock size={13} weight="fill" className="shrink-0 text-mist" />
          <span className="truncate">{site.label.slice(0, typed)}</span>
          {!ready && <span className="-ml-1.5 h-4 w-[2px] bg-lanyard" />}
        </p>
        <a href={site.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${site.label}`} className={icon}>
          <ArrowUpRight size={17} weight="bold" />
        </a>
        {!reduce && !ready && <span key={now} aria-hidden="true" className="browser-load absolute inset-x-0 bottom-0 h-[2px] origin-left bg-lanyard" />}
      </div>
      <div className="relative h-[300px] overflow-hidden bg-field sm:h-[380px]">
        <Image src={liveSites[was].src} alt="" width={1100} height={6400} sizes="(max-width: 1024px) 100vw, 760px" className="absolute inset-x-0 top-0 h-auto w-full" />
        {ready && (
          <div key={now} className={`absolute inset-0 ${was === now ? '' : 'swap-in'}`}>
            <Image
              src={site.src}
              alt={`${site.name} website`}
              width={1100}
              height={6400}
              priority={now === 0}
              sizes="(max-width: 1024px) 100vw, 760px"
              className={`h-auto w-full ${reduce ? '' : 'browse'}`}
              style={{ animationPlayState: seen ? 'running' : 'paused' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
