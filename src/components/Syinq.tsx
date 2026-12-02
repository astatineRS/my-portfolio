import Image from 'next/image';
import { AppleLogo, ArrowUpRight, GooglePlayLogo, SealCheck } from '@phosphor-icons/react/dist/ssr';
import { syinq } from '@/content';
import { Parallax, RevealText, Rise } from './motion';

export default function Syinq() {
  return (
    <section id="syinq" aria-labelledby="syinq-title" className="relative border-t border-line bg-field-deep py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <RevealText id="syinq-title" text="SYINQ verifies who you ride with." className="display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock" />
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist">
              A verified commute network for students and professionals who study or work near each other, starting with shared rides. I co-founded it in 2024
              and run product, design and the company. It is live on iOS and Android.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href={syinq.appStore} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <AppleLogo size={19} weight="fill" aria-hidden="true" /> App Store
            </a>
            <a href={syinq.playStore} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <GooglePlayLogo size={19} weight="fill" aria-hidden="true" /> Google Play
            </a>
            <a href={syinq.site} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              syinq.com <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Onboarding, screen by screen. Scrolls sideways; the order is the real flow. */}
      <div className="mt-16">
        <ol
          aria-label="SYINQ onboarding screens"
          className="rail mx-auto flex max-w-[1600px] gap-5 overflow-x-auto px-4 pb-6 sm:px-6 lg:px-10"
          tabIndex={0}
        >
          {syinq.screens.map((s, i) => (
            <li key={s.src} className="w-[230px] shrink-0 sm:w-[250px]">
              <Rise i={i}>
              <div className="overflow-hidden rounded-[30px] bg-[#0d1514] p-[7px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                <Image src={s.src} alt={`SYINQ app: ${s.caption}`} width={560} height={1211} sizes="250px" className="h-auto w-full rounded-[23px]" />
              </div>
              <p className="mt-4 flex gap-3 text-[15px] leading-snug text-stock">
                <span className="data pt-[2px] text-[12px] text-lanyard">{String(i + 1).padStart(2, '0')}</span>
                {s.caption}
              </p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto mt-16 grid max-w-page gap-x-10 gap-y-12 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
        <div>
          <h3 className="display-wide text-2xl font-bold text-stock">The trust layer</h3>
          <ul className="mt-5 space-y-3">
            {syinq.trust.map((t) => (
              <li key={t} className="flex items-start gap-3 text-mist">
                <SealCheck size={20} weight="fill" className="mt-[2px] shrink-0 text-lanyard" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="display-wide text-2xl font-bold text-stock">The ride, end to end</h3>
          <ol className="mt-5 space-y-3">
            {syinq.lifecycle.map((t, i) => (
              <li key={t} className="flex items-start gap-3 text-mist">
                <span className="data w-5 shrink-0 pt-[3px] text-[12px] text-stock/60">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="display-wide text-2xl font-bold text-stock">What I own</h3>
          <ul className="mt-5 space-y-3 text-mist">
            {syinq.owned.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <figure className="mx-auto mt-20 max-w-page px-4 sm:px-6 lg:px-10">
        <Parallax className="rounded-[14px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]" distance={30}>
          <Image src="/work/syinq/web.jpg" alt="The syinq.com home page: One app for every campus move, with the app shown on a phone over an illustrated campus" width={1600} height={1000} sizes="(max-width: 1280px) 100vw, 1200px" className="h-auto w-full" />
        </Parallax>
        <figcaption className="mt-4 text-sm text-mist">syinq.com, the public face of the product.</figcaption>
      </figure>
    </section>
  );
}
