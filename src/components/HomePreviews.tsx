import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { cases, home, syinq } from '@/content';
import Dots from '@/dots/Dots';
import Aim from './Aim';
import Fade from './Fade';
import StoryPhone from './StoryPhone';

const h2 = 'display text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock';
const wrap = 'mx-auto max-w-page px-4 sm:px-6 lg:px-10';

export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="border-t border-line">
      <Aim className="py-20 md:py-28">
      <div className={wrap}>
        <h2 id="skills-title" className={h2}>
          {home.skillsTitle}
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-12">
          {home.skills.map((s) => (
            <li key={s.scene} className={s.wide ? 'md:col-span-7' : 'md:col-span-5'}>
              <Link
                href={s.href}
                data-board
                className={`tile group flex h-full flex-col overflow-hidden rounded-[14px] ${s.yellow ? 'bg-lanyard text-ink' : 'bg-field-deep text-stock'}`}
              >
                <span className="block h-[240px] md:h-[290px]">
                  <Dots scene={s.scene} theme={s.yellow ? 'yellow' : 'dark'} cols={s.wide ? 78 : 56} colsSmall={52} label={s.alt} />
                </span>
                <span className="flex items-end justify-between gap-4 p-5 sm:p-6">
                  <span>
                    <span className="display block text-[22px] font-semibold leading-tight">{s.name}</span>
                    <span className={`mt-1 block text-[15px] ${s.yellow ? 'text-ink/80' : 'text-mist'}`}>{s.line}</span>
                  </span>
                  <ArrowRight size={22} aria-hidden="true" className="nudge shrink-0" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      </Aim>
    </section>
  );
}

export function SyinqPreview() {
  return (
    <section id="syinq" aria-labelledby="syinq-title">
      <div data-board className="h-[260px] md:h-[340px]">
        <Dots scene="ride" theme="yellow" cols={132} colsSmall={58} rows={30} rowsSmall={26} label="A dot display of a car picking up three people on the same route" />
      </div>
      <div className={`${wrap} grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center`}>
        <div>
          <h2 id="syinq-title" className={h2}>
            {syinq.headline}
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-mist">{home.syinqLine}</p>
          <Link href="/syinq" className="btn-primary mt-8">
            {home.syinqLink} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <StoryPhone screens={home.syinqScreens} />
      </div>
    </section>
  );
}

export function WorkPreview() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-20 md:py-28">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className={h2}>
            {home.workTitle}
          </h2>
          <Link href="/work" className="btn-ghost">
            {home.workLink} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-2">
          {home.clients.map((c) => (
            <li key={c.id}>
              <Link href={`/work#${c.id}`} className="group block">
                <Fade effect="mist" duration={1.8}>
                  <span className="block aspect-[16/10] overflow-hidden rounded-[14px]">
                    <Image src={c.shot} alt={`${cases[c.id].name} website`} width={1100} height={700} sizes="(max-width: 768px) 100vw, 600px" className="shot-zoom h-full w-full object-cover object-top" />
                  </span>
                </Fade>
                <span className="mt-4 flex items-center justify-between gap-4">
                  <span>
                    <span className="display block text-[22px] font-semibold leading-tight text-stock">{cases[c.id].name}</span>
                    <span className="mt-1 block text-[15px] text-mist">{c.line}</span>
                  </span>
                  <ArrowRight size={22} aria-hidden="true" className="nudge shrink-0 text-stock" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
