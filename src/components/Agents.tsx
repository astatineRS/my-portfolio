'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Pause, Play } from '@phosphor-icons/react';
import { logoOf } from '@/content';
import { runs } from '@/agentRuns';
import SpecularButton from './bits/SpecularButton';
import { RevealText } from './motion';

const STEP_MS = 2100;
import { ease } from '@/timing';

function clock(s: number) {
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function Agents() {
  const reduce = useReducedMotion();
  const deskRef = useRef<HTMLDivElement>(null);
  const inView = useInView(deskRef, { amount: 0.35 });
  const [runIdx, setRunIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const run = runs[runIdx];
  const done = step >= run.steps.length - 1;

  // Advance through the run while it is on screen; then move to the next run.
  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const t = setTimeout(
      () => {
        if (done) {
          setRunIdx((r) => (r + 1) % runs.length);
          setStep(0);
        } else setStep((s) => s + 1);
      },
      done ? 3200 : STEP_MS,
    );
    return () => clearTimeout(t);
  }, [playing, inView, reduce, step, done]);

  // Reduced motion: show the whole run at once.
  const shown = reduce ? run.steps.length - 1 : step;
  const current = run.steps[shown];

  const nodes = useMemo(() => {
    const n = run.tools.length;
    return run.tools.map((name, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return { name, x: 50 + Math.cos(a) * 35, y: 50 + Math.sin(a) * 34 };
    });
  }, [run]);
  const active = nodes.find((n) => n.name === current.tool)!;
  const usedTools = new Set(run.steps.slice(0, shown + 1).map((s) => s.tool));
  const phaseIdx = run.phases.indexOf(current.phase);
  const log = run.steps.slice(0, shown + 1).map((s, i) => ({ ...s, i }));

  return (
    <section id="agents" aria-labelledby="agents-title" className="relative overflow-hidden border-t border-line bg-field-deep py-20 md:py-28">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="agents-title" text="I run my work through agents." className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock" />
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-mist">A replay of a typical job. Each tool does its part, and nothing ships until I approve it.</p>

        <div role="tablist" aria-label="Choose a run" className="mt-10 flex flex-wrap gap-3">
          {runs.map((r, i) => (
            <SpecularButton
              key={r.id}
              role="tab"
              aria-selected={i === runIdx}
              onClick={() => {
                setRunIdx(i);
                setStep(0);
                setPlaying(true);
              }}
              size="sm"
              radius={999}
              tint={i === runIdx ? '#f2d43d' : '#ffffff'}
              tintOpacity={i === runIdx ? 1 : 0.05}
              textColor={i === runIdx ? '#111816' : '#eef1ec'}
              lineColor={i === runIdx ? '#ffffff' : '#f2d43d'}
              baseColor={i === runIdx ? '#f2d43d' : '#5a6662'}
              thickness={1.6}
              style={{ fontWeight: 600, fontSize: 15 }}
            >
              {r.label}
            </SpecularButton>
          ))}
        </div>

        <div ref={deskRef} className="mt-6 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Orchestration graph */}
          <div className="relative aspect-square w-full overflow-hidden rounded-[14px] bg-field shadow-[inset_0_0_0_1px_var(--line)] sm:aspect-[4/3.4] lg:aspect-auto lg:min-h-[560px]">
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <motion.circle
                cx="50"
                cy="50"
                r="36"
                fill="none"
                stroke="var(--line)"
                strokeWidth="0.25"
                strokeDasharray="0.8 1.6"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '50px', originY: '50px' }}
              />
              {nodes.map((n) => {
                const isActive = n.name === current.tool;
                const used = usedTools.has(n.name);
                return (
                  <line
                    key={n.name}
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    stroke={isActive ? 'var(--lanyard)' : used ? 'rgba(228,233,227,0.32)' : 'rgba(228,233,227,0.1)'}
                    strokeWidth={isActive ? 0.45 : 0.25}
                    style={{ transition: 'stroke 0.5s' }}
                  />
                );
              })}
              {!reduce && (
                <motion.circle
                  key={`${run.id}-${shown}`}
                  r="1.1"
                  fill="var(--lanyard)"
                  initial={{ cx: 50, cy: 50, opacity: 0 }}
                  animate={{ cx: [50, active.x], cy: [50, active.y], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                />
              )}
            </svg>

            {/* Orchestrator in the middle */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                {!reduce && playing && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full ring-2 ring-lanyard"
                    animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-lanyard sm:h-20 sm:w-20">
                  <Image src="/raunak.jpg" alt="" fill sizes="80px" className="object-cover object-[50%_25%]" />
                </div>
              </div>
              <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 bg-field px-2 pb-1 text-center">
                <p className="text-[13px] font-semibold text-stock">Raunak</p>
                <p className="data text-[11px] text-mist">orchestrating</p>
              </div>
            </div>

            {/* Tool nodes */}
            {nodes.map((n) => {
              const isActive = n.name === current.tool;
              const used = usedTools.has(n.name);
              return (
                <div key={`${run.id}-${n.name}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                <motion.div
                  className="relative"
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                  animate={{ opacity: used || isActive ? 1 : 0.45, scale: isActive ? 1.14 : 1 }}
                  transition={{ duration: 0.6, ease }}
                >
                  <div
                    className={`relative flex h-11 w-11 items-center justify-center rounded-[12px] bg-field-deep transition-shadow duration-500 sm:h-14 sm:w-14 ${
                      isActive ? 'shadow-[0_0_0_2px_var(--lanyard)]' : 'shadow-[inset_0_0_0_1px_var(--line)]'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logoOf(n.name)} alt="" className="h-6 w-6 object-contain sm:h-7 sm:w-7" />
                    {used && !isActive && (
                      <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-stock text-ink">
                        <Check size={10} weight="bold" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <span className={`absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap bg-field px-1.5 text-[12px] font-medium sm:block ${isActive ? 'text-stock' : 'text-mist'}`}>{n.name}</span>
                </motion.div>
                </div>
              );
            })}
          </div>

          {/* Live log */}
          <div className="flex min-h-[460px] flex-col overflow-hidden rounded-[14px] bg-[#0f1716] shadow-[inset_0_0_0_1px_var(--line)]">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div className="min-w-0">
                <p className="data text-[11px] text-mist">Replay</p>
                <p className="truncate font-semibold text-stock">{run.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause the replay' : 'Play the replay'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stock shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-field-raise"
              >
                {playing ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
              </button>
            </div>

            <ol className="flex flex-1 flex-col justify-end gap-1 overflow-hidden px-3 py-4" aria-live="polite">
              <AnimatePresence initial={false}>
                {log.slice(-7).map((l) => (
                  <motion.li
                    key={`${run.id}-${l.i}`}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(4px)' }}
                    animate={{ opacity: l.i === shown ? 1 : 0.55, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease }}
                    className={`flex items-start gap-3 rounded-[10px] px-2.5 py-2 ${l.i === shown ? 'bg-field-raise' : ''}`}
                  >
                    <span className="data w-11 shrink-0 pt-[3px] text-[11px] text-mist">{clock(6 + l.i * 23)}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logoOf(l.tool)} alt="" className="mt-[1px] h-5 w-5 shrink-0 object-contain" />
                    <p className="text-[14.5px] leading-snug text-stock">
                      <span className="font-semibold">{l.tool}</span>
                      <span className="text-mist"> {l.text}</span>
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>

            <div className="border-t border-line px-5 py-4">
              <ol className="flex gap-1.5" aria-label="Phases">
                {run.phases.map((p, i) => (
                  <li key={p} className="flex-1">
                    <div className="h-1 overflow-hidden rounded-full bg-field-raise">
                      <motion.div
                        className="h-full origin-left bg-lanyard"
                        initial={false}
                        animate={{ scaleX: i < phaseIdx || (done && i === phaseIdx) ? 1 : i === phaseIdx ? 0.5 : 0 }}
                        transition={{ duration: 0.7, ease }}
                      />
                    </div>
                    <p className={`mt-2 hidden text-[11.5px] sm:block ${i <= phaseIdx ? 'text-stock' : 'text-mist/70'}`}>{p}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="mt-5 text-[14px] text-mist">Agents compress the work. Judgment, taste and accountability stay with me.</p>
      </div>
    </section>
  );
}
