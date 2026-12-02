'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Briefcase, Certificate, Flag, GraduationCap, Medal } from '@phosphor-icons/react';
import { badges, timeline, type RecordKind } from '@/content';
import { RevealText, Rise } from './motion';

const ease = [0.16, 1, 0.3, 1] as const;
const kindIcon: Record<RecordKind, React.ReactNode> = {
  Role: <Briefcase size={16} weight="bold" />,
  Milestone: <Flag size={16} weight="bold" />,
  Award: <Medal size={16} weight="bold" />,
  Education: <GraduationCap size={16} weight="bold" />,
};

function Entry({ i, onActive, active }: { i: number; onActive: (i: number) => void; active: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const e = timeline[i];

  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  return (
    <li ref={ref} className="relative pb-10 pl-10 sm:pl-14">
      {/* Node on the rail */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1 flex h-[30px] w-[30px] items-center justify-center rounded-full transition-all duration-500 sm:left-[4px] ${
          active ? 'scale-110 bg-lanyard text-ink' : seen ? 'bg-field-raise text-stock' : 'bg-field-deep text-mist shadow-[inset_0_0_0_1px_var(--line)]'
        }`}
      >
        {kindIcon[e.kind]}
      </span>
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 24 }}
        animate={seen ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.8, ease }}
        className={`rounded-[14px] p-5 transition-colors duration-500 sm:p-6 ${active ? 'bg-field-raise' : 'bg-transparent'}`}
      >
        <p className="data flex items-center gap-2 text-[12px] text-mist">
          <span className="text-lanyard">{e.year}</span>
          <span aria-hidden="true">/</span>
          {e.kind}
        </p>
        <h3 className="display-wide mt-2 text-[clamp(1.35rem,2.4vw,1.8rem)] font-bold leading-tight text-stock">{e.title}</h3>
        {e.org && <p className="mt-1 text-[15px] font-medium text-mist">{e.org}</p>}
        <p className="mt-3 max-w-[56ch] text-[15.5px] leading-relaxed text-stock/80">{e.note}</p>
      </motion.div>
    </li>
  );
}

export default function Record() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 55%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const year = timeline[active].year;
  const kindCounts = timeline.slice(0, active + 1).reduce<Record<string, number>>((a, e) => ((a[e.kind] = (a[e.kind] || 0) + 1), a), {});

  return (
    <section id="record" aria-labelledby="record-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Sticky year counter */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100dvh-8rem)] lg:self-start">
            <RevealText id="record-title" text="The record." className="display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock" />
            <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-mist">Five years, from campus design to a live company, in order.</p>
            <div className="mt-10 hidden lg:block" aria-hidden="true">
              <div className="relative h-[clamp(7rem,13vw,11rem)] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={year}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.6, ease }}
                    className="display absolute inset-0 text-[clamp(7rem,13vw,11rem)] font-extrabold leading-none text-lanyard"
                  >
                    {year}
                  </motion.p>
                </AnimatePresence>
              </div>
              <dl className="mt-8 grid max-w-[400px] grid-cols-4 gap-3">
                {(['Role', 'Milestone', 'Award', 'Education'] as RecordKind[]).map((k) => (
                  <div key={k} className="rounded-[12px] p-3 shadow-[inset_0_0_0_1px_var(--line)]">
                    <dd className="display text-[30px] font-extrabold leading-none text-stock">{kindCounts[k] || 0}</dd>
                    <dt className="data mt-1 text-[11px] text-mist">{{ Role: 'Roles', Milestone: 'Milestones', Award: 'Awards', Education: 'Degree' }[k]}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-10 left-[14px] top-2 w-[2px] rounded-full bg-line sm:left-[18px]">
              <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top rounded-full bg-lanyard" />
            </div>
            <ol ref={listRef}>
              {timeline.map((_, i) => (
                <Entry key={i} i={i} active={i === active} onActive={setActive} />
              ))}
            </ol>
          </div>
        </div>

        {/* Credentials shelf */}
        <div className="mt-16">
          <h3 className="display-wide flex items-center gap-2 text-2xl font-bold text-stock">
            <Certificate size={26} aria-hidden="true" className="text-lanyard" /> Certifications
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {badges.map((b, i) => (
              <li key={b.title}>
                <Rise i={i} className="stock group flex h-full flex-col p-5 transition-transform duration-500 ease-out hover:-translate-y-1">
                  <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-[10px] bg-white">
                    {b.icon ? (
                      <Image src={b.icon} alt="" width={40} height={40} className="h-9 w-9 object-contain" />
                    ) : (
                      <Certificate size={24} className="text-ink" aria-hidden="true" />
                    )}
                  </span>
                  <p className="mt-4 font-semibold leading-snug">{b.title}</p>
                  <p className="mt-1 text-[14px] text-ink-soft">{b.issuer}</p>
                  {b.href && (
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-4 text-[14px] font-semibold underline">
                      Verify on Credly <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </Rise>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
