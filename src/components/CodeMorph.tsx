'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { contact } from '@/content';
import { ease } from '@/timing';

// [text, colour, id]. Tokens that share an id travel from one file to the next.
type Token = [string, ('k' | 's' | 'n' | 'p')?, string?];
const files: { name: string; line: string; code: Token[][] }[] = [
  {
    name: 'design-tokens.json',
    line: 'I decide',
    code: [
      [['{', 'p', 'open']],
      [['  "signal"', 'k', 'bg'], [': ', 'p', 'c1'], ['"', 's'], ['#f2d43d', 's', 'yellow'], ['",', 'p']],
      [['  "pill"', 'k', 'radius'], [': ', 'p', 'c2'], ['999', 'n', 'pill'], [',', 'p']],
      [['  "press"', 'k', 'press'], [': ', 'p', 'c3'], ['0.98', 'n', 'scale']],
      [['}', 'p', 'close']],
    ],
  },
  {
    name: 'globals.css',
    line: 'I build',
    code: [
      [['.btn-primary', 'k', 'name'], [' {', 'p', 'open']],
      [['  background', 'k', 'bg'], [': ', 'p', 'c1'], ['#f2d43d', 's', 'yellow'], [';', 'p']],
      [['  border-radius', 'k', 'radius'], [': ', 'p', 'c2'], ['999', 'n', 'pill'], ['px;', 'p']],
      [['}', 'p', 'close']],
      [['.btn-primary:active', 'k'], [' {', 'p']],
      [['  transform', 'k', 'press'], [': ', 'p', 'c3'], ['scale(', 'p'], ['0.98', 'n', 'scale'], [');', 'p']],
      [['}', 'p']],
    ],
  },
  {
    name: 'Hero.tsx',
    line: 'I ship',
    code: [
      [['<a', 'k', 'open']],
      [['  className', 'k'], ['="', 'p'], ['btn-primary', 's', 'name'], ['"', 'p']],
      [['  href', 'k'], ['={', 'p'], ['contact.booking', 'n'], ['}', 'p']],
      [['>', 'k']],
      [['  Book a call', 's']],
      [['</a>', 'k', 'close']],
    ],
  },
];
const tint = { k: 'text-stock', s: 'text-lanyard', n: 'text-[#8fd6c4]', p: 'text-mist' };

/* One decision moving through three files, with the button it makes beside it. */
export default function CodeMorph() {
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [now, setNow] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!seen || !auto || reduce) return;
    const t = setTimeout(() => setNow((n) => (n + 1) % files.length), 3400);
    return () => clearTimeout(t);
  }, [seen, auto, reduce, now]);

  return (
    <section id="build" aria-labelledby="build-title" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <h2 id="build-title" className="display text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock">
          One decision, all the way to code.
        </h2>
        <div ref={root} className="mt-10 grid overflow-hidden rounded-[14px] bg-field-deep shadow-[inset_0_0_0_1px_var(--line)] lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div role="tablist" aria-label="Files" className="flex overflow-x-auto border-b border-line [scrollbar-width:none]">
              {files.map((f, i) => (
                <button
                  key={f.name}
                  type="button"
                  role="tab"
                  aria-selected={i === now}
                  onClick={() => {
                    setAuto(false);
                    setNow(i);
                  }}
                  className={`shrink-0 px-5 py-4 text-left text-[14px] font-semibold transition-colors duration-200 ${i === now ? 'bg-field-raise text-stock' : 'text-mist hover:text-stock'}`}
                >
                  {f.line}
                </button>
              ))}
              <span className="data ml-auto hidden self-center pr-5 text-[12px] text-mist sm:block">{files[now].name}</span>
            </div>
            <pre className="data h-[270px] overflow-x-auto p-5 text-[14px] leading-[1.9] sm:p-7 sm:text-[16px]">
              <code>
                {files[now].code.map((row, r) => (
                  <span key={`${now}-${r}`} className="block">
                    <AnimatePresence initial={false}>
                      {row.map(([text, kind = 'p', id], i) => (
                        <motion.span
                          key={id ?? `${now}-${r}-${i}`}
                          layoutId={id && !reduce ? `code-${id}` : undefined}
                          initial={id || reduce ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.6, ease, opacity: { duration: 0.25, delay: 0.25 } }}
                          className={`inline-block whitespace-pre ${tint[kind]}`}
                        >
                          {text}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </span>
                ))}
              </code>
            </pre>
          </div>
          <div className="flex min-h-[200px] items-center justify-center border-t border-line p-8 lg:border-l lg:border-t-0">
            <a
              href={contact.booking}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-8 py-4 text-[19px] font-semibold transition-[background-color,border-radius,color,box-shadow,transform] duration-500 active:scale-[0.98] ${
                now === 0 ? 'rounded-[4px] text-mist shadow-[inset_0_0_0_1.5px_var(--mist)]' : 'rounded-[40px] bg-lanyard text-ink'
              }`}
            >
              Book a call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
