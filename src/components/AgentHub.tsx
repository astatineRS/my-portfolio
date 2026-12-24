'use client';

import { useState } from 'react';
import { ArrowsClockwise, CalendarCheck, ChatCircleDots, FacebookLogo, Globe, InstagramLogo, UserCircle, WhatsappLogo, type Icon } from '@phosphor-icons/react';
import Dots from '@/dots/Dots';

type Node = { name: string; icon: Icon; line: string };
const into: Node[] = [
  { name: 'WhatsApp', icon: WhatsappLogo, line: 'A teacher says hello on WhatsApp. The agent picks it up.' },
  { name: 'Instagram', icon: InstagramLogo, line: 'Instagram messages land in the same queue.' },
  { name: 'Facebook', icon: FacebookLogo, line: 'Facebook messages land in the same queue.' },
  { name: 'Website', icon: Globe, line: 'Website forms start a chat, not a waiting list.' },
];
const out: Node[] = [
  { name: 'First reply', icon: ChatCircleDots, line: 'The first reply shows proof before price.' },
  { name: 'Demo booking', icon: CalendarCheck, line: 'The agent offers a slot and books the demo.' },
  { name: 'Follow-ups', icon: ArrowsClockwise, line: 'Follow-ups respect 24-hour windows and approved templates.' },
  { name: 'A person', icon: UserCircle, line: 'People step in where trust matters.' },
];
const y = [12, 37.3, 62.6, 88];
const left = (i: number) => `M 27 ${y[i]} C 40 ${y[i]}, 38 50, 50 50`;
const right = (i: number) => `M 50 50 C 62 50, 60 ${y[i]}, 73 ${y[i]}`;

/* Every message meets at one agent, then leaves as an action. Point at a node to follow it. */
export default function AgentHub() {
  const [pick, setPick] = useState<string | null>(null);
  const line = [...into, ...out].find((n) => n.name === pick)?.line ?? 'Every message meets one agent. Pick a step to follow it.';
  const wire = (n: Node, i: number, side: 'l' | 'r') => {
    const d = side === 'l' ? left(i) : right(i);
    const on = pick === n.name;
    return (
      <g key={n.name}>
        <path d={d} fill="none" vectorEffect="non-scaling-stroke" strokeWidth={on ? 2.5 : 1.5} stroke={on ? 'var(--lanyard)' : 'rgba(238,241,236,0.2)'} />
        <path
          d={d}
          pathLength={100}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeWidth={3.5}
          strokeLinecap="round"
          stroke={side === 'l' ? 'var(--stock)' : 'var(--lanyard)'}
          className="pulse"
          style={{ animationDelay: `${(side === 'l' ? 0 : 1.3) + i * 0.55}s`, opacity: pick && !on ? 0 : undefined }}
        />
      </g>
    );
  };
  const button = (n: Node, i: number, side: 'l' | 'r') => (
    <button
      key={n.name}
      type="button"
      aria-pressed={pick === n.name}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPick(n.name)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPick(null)}
      onFocus={() => setPick(n.name)}
      onBlur={() => setPick(null)}
      onClick={() => setPick(n.name)}
      style={{ top: `${y[i]}%`, [side === 'l' ? 'left' : 'right']: 0 }}
      className={`absolute flex w-[28%] -translate-y-1/2 flex-col items-center gap-1.5 rounded-[12px] px-1.5 py-2.5 text-[12px] font-semibold leading-tight transition-colors duration-200 sm:flex-row sm:gap-3 sm:px-4 sm:py-3.5 sm:text-left sm:text-[15px] ${pick === n.name ? 'bg-lanyard text-ink' : 'bg-field-raise text-[#eef1ec]'}`}
    >
      <n.icon size={22} aria-hidden="true" className="shrink-0" /> {n.name}
    </button>
  );
  return (
    <div className="rounded-[14px] bg-[#0f1413] p-4 sm:p-7">
      <div className="relative h-[380px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
          {into.map((n, i) => wire(n, i, 'l'))}
          {out.map((n, i) => wire(n, i, 'r'))}
        </svg>
        {into.map((n, i) => button(n, i, 'l'))}
        {out.map((n, i) => button(n, i, 'r'))}
        <div className="absolute left-1/2 top-1/2 h-[104px] w-[104px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[14px] shadow-[0_0_0_1.5px_var(--lanyard)] sm:h-[150px] sm:w-[150px]">
          <Dots scene="agent" cols={21} label="The agent, a dot face that blinks and talks" />
        </div>
      </div>
      <p aria-live="polite" className="mt-5 min-h-[3em] text-center text-[15px] text-[#eef1ec] sm:min-h-[1.5em]">
        {line}
      </p>
    </div>
  );
}
