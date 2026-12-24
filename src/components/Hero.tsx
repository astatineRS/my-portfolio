'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarCheck, EnvelopeSimple } from '@phosphor-icons/react';
import { briefMailto, contact, hero } from '@/content';
import type { Board } from '@/dots/board';
import Dots from '@/dots/Dots';
import { STAGE_SECONDS, stages } from '@/dots/scenes';
import TechText from './TechText';

export default function Hero() {
  const board = useRef<Board | null>(null);
  const params = useRef({ stage: 0, since: 0 });
  const [stage, setStage] = useState(0);

  const go = useCallback((i: number) => {
    params.current.stage = i;
    params.current.since = board.current?.time ?? 0;
    setStage(i);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) board.current?.settle();
  }, []);

  // The board's own clock drives the sequence, so it pauses when the board is off screen.
  useEffect(() => {
    const id = window.setInterval(() => {
      const b = board.current;
      if (b && b.time - params.current.since > STAGE_SECONDS) go((params.current.stage + 1) % stages.length);
    }, 120);
    return () => window.clearInterval(id);
  }, [go]);

  return (
    <section id="top" aria-labelledby="hero-title">
      <div data-board className="h-[clamp(330px,48svh,460px)] border-b border-line md:h-[clamp(280px,46svh,600px)]">
        <Dots
          scene="hero"
          cols={132}
          colsSmall={56}
          rows={45}
          rowsSmall={65}
          params={params.current}
          label="A dot display showing one phone screen go from sketch to wireframe, interface, motion and the app store"
          onReady={(b) => (board.current = b)}
        />
      </div>

      <div role="group" aria-label="Design stages" className="grid grid-cols-5 border-b border-line">
        {stages.map((s, i) => (
          <button
            key={s.word}
            type="button"
            aria-pressed={stage === i}
            onClick={() => go(i)}
            className={`stage border-line px-1 py-3.5 text-center transition-colors duration-200 md:px-5 md:text-left [&:not(:last-child)]:border-r ${stage === i ? 'bg-lanyard text-ink' : 'text-mist hover:text-stock'}`}
          >
            <span className="block text-[12px] font-semibold md:text-[15px]">{s.label}</span>
            <span className={`hidden text-[13px] lg:block ${stage === i ? 'text-ink/75' : ''}`}>{s.line}</span>
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-page px-4 pb-16 pt-5 sm:px-6 lg:px-10 lg:pb-20">
        <h1 id="hero-title" className="display text-stock">
          <span className="sr-only">{hero.headline}</span>
          <span aria-hidden="true" className="hidden h-[clamp(96px,16svh,150px)] md:block">
            <TechText text={hero.headline} align="left" fontSize={132} fontWeight={600} letterSpacing={-0.04} accentColor="#f2d43d" intro="type" introDuration={1.6} style={{ marginLeft: '-5%', width: '110%' }} />
          </span>
          <span aria-hidden="true" className="block md:hidden">
            {hero.lines.map((l) => (
              <span key={l} className="block h-[74px]">
                <TechText text={l} align="left" fontSize={64} fontWeight={600} letterSpacing={-0.04} accentColor="#f2d43d" specks={8} labels={false} style={{ marginLeft: '-5%', width: '110%' }} />
              </span>
            ))}
          </span>
        </h1>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <p className="max-w-[60ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-mist">{hero.sub}</p>
          <div className="flex flex-wrap gap-3">
            <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <CalendarCheck size={19} weight="bold" aria-hidden="true" /> Book a 45-min intro call
            </a>
            <a href={briefMailto} className="btn-ghost">
              <EnvelopeSimple size={19} aria-hidden="true" /> Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
