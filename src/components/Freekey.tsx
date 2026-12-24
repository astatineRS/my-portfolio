import Image from 'next/image';
import { cases, freekeyCluster as f } from '@/content';
import { Fields, Header, Phone, ScrollFrame } from './filed';
import Dots from '@/dots/Dots';
import AgentHub from './AgentHub';
import Fade from './Fade';
import MentorDrag from './MentorDrag';
import Shot from './Shot';
import Stage from './Stage';
import Compare from './Compare';
import { RevealText, Settle } from './motion';

type Story = { title: string; role: string; status: string; copy: string };

function Story({ s }: { s: Story }) {
  return (
    <div>
      <h3 className="display text-stock text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.05]">{s.title}</h3>
      <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-mist">{s.copy}</p>
      <div className="mt-6">
        <Fields items={[['Role', s.role], ['Status', s.status]]} />
      </div>
    </div>
  );
}

function Phones({ items }: { items: [string, string, number?, number?][] }) {
  return (
    <ul className="grid grid-cols-2 items-start gap-3 sm:gap-5 md:grid-cols-4">
      {items.map(([src, cap, w, h]) => (
        <li key={src}>
          <Phone src={`/work/freekey/${src}.webp`} alt={`Freekey student app: ${cap}`} w={w} h={h} />
          <p className="mt-3 w-fit rounded-full bg-field-deep px-2.5 py-1 text-[13px] font-medium leading-snug text-stock">{cap}</p>
        </li>
      ))}
    </ul>
  );
}

const card = 'case';

export default function Freekey() {
  const site = cases.freekey;
  return (
    <section id="freekey" aria-labelledby="freekey-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="freekey-title" text={f.title} className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock" />
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist">{f.intro}</p>
        <p className="mt-3 text-[15px] font-medium text-mist">{f.role}</p>

        {/* Characters, set straight on the field */}
        <article className="mt-16 grid gap-10 pb-10 text-stock lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <Story s={f.characters} />
          <Fade className="min-w-0">
            <MentorDrag />
            <ul aria-label="Fold’s six expressions" className="mx-auto mt-10 grid max-w-[460px] grid-cols-6 items-end gap-2 sm:gap-4">
              {['Ready', 'Listening', 'Thinking', 'Explaining', 'Try again', 'Well done'].map((n) => (
                <li key={n} className="text-center">
                    <Image src={`/work/freekey/fold-${n.toLowerCase().replace(' ', '-')}.webp`} alt="" width={260} height={240} sizes="64px" className="h-auto w-full" />
                    <p className="mt-2 text-[11px] leading-tight text-mist">{n}</p>
                </li>
              ))}
            </ul>
          </Fade>
        </article>

        {/* Student app */}
        <Settle className="mt-20 md:mt-28">
          <article className={card}>
            <Story s={f.student} />
            <Stage className="mt-10">
              <Fade className="p-4 sm:p-8 lg:p-12">
              <Phones
                items={[
                  ['ui-mentor-choice', 'Choose your mentor', 504, 1098],
                  ['ui-home', 'Home'],
                  ['ui-doubt', 'Ask a doubt'],
                  ['ui-practice', 'Practice hub'],
                ]}
              />
              </Fade>
            </Stage>
            <div className="mt-14">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="display-wide text-[clamp(1.35rem,2.4vw,1.8rem)] font-bold leading-tight text-stock">Low-fi flow → final UI → developer handoff</p>
                  <p className="mt-3 text-[15px] text-mist">Drag across a screen to compare the wireframe with the final design.</p>
                </div>
                <Stage className="mx-auto w-full max-w-[620px] lg:w-[620px]">
                  <Fade className="grid grid-cols-2 gap-4 p-4 sm:gap-8 sm:p-10">
                  <Compare wire="/work/freekey/wire-home.webp" ui="/work/freekey/ui-home.webp" label="Home" />
                  <Compare wire="/work/freekey/wire-scanner.webp" ui="/work/freekey/ui-scanner.webp" label="Copy check" />
                  </Fade>
                </Stage>
              </div>
              <div className="rail rail-bare -mx-5 mt-8 overflow-x-auto px-5 sm:mx-0 sm:px-0" tabIndex={0} aria-label="Teacher mock test flow, low-fi">
                <Fade className="min-w-[900px]"><Image src="/work/freekey/flow-row.webp" alt="Low-fi flow map of the teacher mock test: paper, scan, submit, teacher check and result" width={2400} height={440} sizes="1200px" className="h-auto w-full rounded-[10px]" /></Fade>
              </div>
              <p className="mt-3 text-[13px] text-mist">Screens show sample data.</p>
            </div>
          </article>
        </Settle>

        {/* CopyCheck */}
        <Settle className="mt-20 md:mt-28">
          <article className={card}>
            <Story s={f.copycheck} />
            <div data-board className="mt-8 h-[200px] overflow-hidden rounded-[10px] md:h-[280px]">
              <Dots scene="copies" cols={104} colsSmall={56} rows={27} rowsSmall={27} label="Answer sheets flying into a checker and coming out as marked results" />
            </div>
            <div className="mt-6 grid items-start gap-6 md:grid-cols-[1fr_220px]">
              <div className="grid gap-8">
                <Shot src="/work/freekey/copycheck-checking.webp" alt="CopyCheck desktop: answer copies being checked as they arrive" w={1500} h={1105} cap="Checking as copies arrive. Sample data." />
                <Shot src="/work/freekey/copycheck-analysis.webp" alt="CopyCheck desktop: class analysis with marks spread and sections to act on" w={1500} h={1329} cap="Class analysis. Sample data." />
              </div>
              <Shot sizes="220px" className="mx-auto w-[220px]" src="/work/freekey/copycheck-mobile.webp" alt="CopyCheck on a phone" w={520} h={1635} cap="On a phone. Sample data." />
            </div>
          </article>
        </Settle>

        {/* CMS and sales autopilot */}
        <Settle className="mt-20 md:mt-28">
          <article className={`${card} grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center`}>
            <Story s={f.cms} />
            <Stage yellow>
              <Fade className="mx-auto grid w-full max-w-[520px] grid-cols-2 gap-4 p-5 sm:gap-6 sm:p-10">
              <Phone src="/work/freekey/cms-home.webp" alt="Teacher content home with Create, Organize and Execute modes" w={520} h={1054} />
              <Phone src="/work/freekey/cms-confirm.webp" alt="Chat reply with a confirm card that pauses the AI before sending to students" w={520} h={1054} />
              </Fade>
            </Stage>
          </article>
        </Settle>

        <Settle className="mt-20 md:mt-28">
          <article className={card}>
            <Story s={f.sales} />
            <div className="mt-8">
              <AgentHub />
            </div>
            <div className="rail rail-bare -mx-5 mt-8 overflow-x-auto px-5 sm:mx-0 sm:px-0" tabIndex={0} aria-label="Sales automation workflow">
              <Fade className="min-w-[900px]"><Image src="/work/freekey/sales-flow.webp" alt="Automation workflow: inbound chats and daily outbound research feed one pipeline, with AI replies, demo booking, follow-ups and a person for the live demo" width={2000} height={1129} sizes="1200px" className="h-auto w-full rounded-[10px]" /></Fade>
            </div>
          </article>
        </Settle>

        {/* The live website */}
        <Settle className="mt-20 md:mt-28">
          <article className={`${card} grid gap-10 lg:grid-cols-2 lg:items-center`}>
            <Header c={site} />
            <Fade className="relative">
              <ScrollFrame src="/work/freekey/site.jpg" alt="Full Freekey home page" label="freekey.ai" />
              <div className="absolute -bottom-6 right-3 hidden w-[120px] sm:block">
                <Phone src="/work/freekey/mobile.jpg" alt="Freekey on a phone" w={520} h={1125} />
              </div>
            </Fade>
          </article>
        </Settle>
      </div>
    </section>
  );
}
