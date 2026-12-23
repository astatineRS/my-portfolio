import Image from 'next/image';
import { cases, freekeyCluster as f } from '@/content';
import { Fields, Header, Phone, ScrollFrame } from './filed';
import { RevealText, Settle } from './motion';

type Story = { title: string; role: string; status: string; copy: string };

function Story({ s }: { s: Story }) {
  return (
    <div>
      <h3 className="display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[0.92]">{s.title}</h3>
      <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-ink-soft">{s.copy}</p>
      <div className="mt-6">
        <Fields items={[['Role', s.role], ['Status', s.status]]} />
      </div>
    </div>
  );
}

function Shot({ src, alt, w, h, cap, className = '' }: { src: string; alt: string; w: number; h: number; cap: string; className?: string }) {
  return (
    <figure className={className}>
      <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 1024px) 100vw, 800px" className="h-auto w-full rounded-[10px] ring-1 ring-ink/10" />
      <figcaption className="mt-2 text-[13px] text-ink-soft">{cap}</figcaption>
    </figure>
  );
}

function Phones({ items }: { items: [string, string, number?, number?][] }) {
  return (
    <ul className="grid grid-cols-2 items-start gap-3 sm:gap-5 md:grid-cols-4">
      {items.map(([src, cap, w, h]) => (
        <li key={src}>
          <Phone src={`/work/freekey/${src}.webp`} alt={`Freekey student app: ${cap}`} w={w} h={h} />
          <p className="mt-3 text-[13px] font-medium leading-snug text-ink-soft">{cap}</p>
        </li>
      ))}
    </ul>
  );
}

const card = 'stock p-5 sm:p-8 lg:p-10';

export default function Freekey() {
  const site = cases.freekey;
  return (
    <section id="freekey" aria-labelledby="freekey-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="freekey-title" text={f.title} className="display max-w-[16ch] text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock" />
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist">{f.intro}</p>
        <p className="mt-3 text-[15px] font-medium text-mist">{f.role}</p>

        {/* Characters */}
        <Settle className="mt-16">
          <article className={card}>
            <ul className="grid grid-cols-3 gap-3 sm:gap-5">
              {['Fold', 'Pip', 'Loop'].map((n) => (
                <li key={n}>
                  <Image src={`/work/freekey/${n.toLowerCase()}.webp`} alt={`${n}, a Freekey mentor character`} width={520} height={520} sizes="(max-width: 1024px) 30vw, 380px" className="aspect-square h-auto w-full rounded-[10px] bg-[#f8f6fc] object-contain" />
                </li>
              ))}
            </ul>
            <Image src="/work/freekey/fold-states.webp" alt="Six expression states of Fold: ready, listening, thinking, explaining, try again and well done" width={1400} height={275} sizes="(max-width: 1280px) 100vw, 1180px" className="mt-3 h-auto w-full rounded-[10px] sm:mt-5" />
            <div className="mt-8">
              <Story s={f.characters} />
            </div>
          </article>
        </Settle>

        {/* Student app */}
        <Settle className="mt-6" tilt={-1.4}>
          <article className={card}>
            <Story s={f.student} />
            <div className="mt-10">
              <Phones
                items={[
                  ['ui-mentor-choice', 'Choose your mentor', 504, 1098],
                  ['ui-home', 'Home'],
                  ['ui-doubt', 'Ask a doubt'],
                  ['ui-practice', 'Practice hub'],
                ]}
              />
            </div>
            <div className="mt-10 border-t border-ink/10 pt-8">
              <p className="display-wide text-[19px] font-bold">Low-fi flow → final UI → developer handoff</p>
              <div className="mt-5">
                <Phones
                  items={[
                    ['wire-home', 'Home, wireframe', 394, 848],
                    ['ui-home', 'Home, final'],
                    ['wire-scanner', 'Copy check, wireframe', 396, 828],
                    ['ui-scanner', 'Copy check, final'],
                  ]}
                />
              </div>
              <div className="rail -mx-5 mt-8 overflow-x-auto px-5 sm:mx-0 sm:px-0" tabIndex={0} aria-label="Teacher mock test flow, low-fi">
                <Image src="/work/freekey/flow-row.webp" alt="Low-fi flow map of the teacher mock test: paper, scan, submit, teacher check and result" width={2400} height={440} sizes="1200px" className="h-auto w-full min-w-[900px] rounded-[10px]" />
              </div>
              <p className="mt-3 text-[13px] text-ink-soft">Screens show sample data.</p>
            </div>
          </article>
        </Settle>

        {/* CopyCheck */}
        <Settle className="mt-6">
          <article className={card}>
            <Story s={f.copycheck} />
            <div className="mt-10 grid items-start gap-5 md:grid-cols-[1fr_200px]">
              <div className="grid gap-5">
                <Shot src="/work/freekey/copycheck-checking.webp" alt="CopyCheck desktop: answer copies being checked as they arrive" w={1500} h={1105} cap="Checking as copies arrive. Sample data." />
                <Shot src="/work/freekey/copycheck-analysis.webp" alt="CopyCheck desktop: class analysis with marks spread and sections to act on" w={1500} h={1329} cap="Class analysis. Sample data." />
              </div>
              <Shot className="mx-auto w-[200px]" src="/work/freekey/copycheck-mobile.webp" alt="CopyCheck on a phone" w={520} h={1635} cap="On a phone. Sample data." />
            </div>
          </article>
        </Settle>

        {/* CMS and sales autopilot */}
        <Settle className="mt-6" tilt={-1.4}>
          <article className={`${card} grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center`}>
            <Story s={f.cms} />
            <div className="grid grid-cols-2 gap-4">
              <Phone src="/work/freekey/cms-home.webp" alt="Teacher content home with Create, Organize and Execute modes" w={520} h={1054} />
              <Phone src="/work/freekey/cms-confirm.webp" alt="Chat reply with a confirm card that pauses the AI before sending to students" w={520} h={1054} />
            </div>
          </article>
        </Settle>

        <Settle className="mt-6">
          <article className={card}>
            <Story s={f.sales} />
            <div className="rail -mx-5 mt-8 overflow-x-auto px-5 sm:mx-0 sm:px-0" tabIndex={0} aria-label="Sales automation workflow">
              <Image src="/work/freekey/sales-flow.webp" alt="Automation workflow: inbound chats and daily outbound research feed one pipeline, with AI replies, demo booking, follow-ups and a person for the live demo" width={2000} height={1129} sizes="1200px" className="h-auto w-full min-w-[900px] rounded-[10px]" />
            </div>
          </article>
        </Settle>

        {/* The live website */}
        <Settle className="mt-6" tilt={1.6}>
          <article className={`${card} grid gap-10 lg:grid-cols-2 lg:items-center`}>
            <Header c={site} />
            <div className="relative">
              <ScrollFrame src="/work/freekey/page.jpg" alt="Full Freekey home page" label="freekey.ai" />
              <div className="absolute -bottom-6 right-3 hidden w-[120px] sm:block">
                <Phone src="/work/freekey/mobile.jpg" alt="Freekey on a phone" w={520} h={1125} />
              </div>
            </div>
          </article>
        </Settle>
      </div>
    </section>
  );
}
