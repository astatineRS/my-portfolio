import Image from 'next/image';
import { AppleLogo, ArrowUpRight, GooglePlayLogo, SealCheck } from '@phosphor-icons/react/dist/ssr';
import { syinq } from '@/content';
import { Phone, ScrollFrame } from './filed';
import { RevealText } from './motion';
import Aim from './Aim';
import Fade from './Fade';
import StoryPhone from './StoryPhone';
import Dots from '@/dots/Dots';

export default function Syinq() {
  return (
    <section id="syinq" aria-labelledby="syinq-title" className="relative pb-24 md:pb-32">
      <div data-board className="mb-16 h-[260px] md:mb-20 md:h-[340px]">
        <Dots scene="ride" theme="yellow" cols={132} colsSmall={58} rows={30} rowsSmall={26} label="A dot display of a car picking up three people on the same route" />
      </div>
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 xl:grid-cols-[1fr_auto] xl:items-end">
          <div>
            <RevealText as="h1" id="syinq-title" text={syinq.headline} className="display text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock" />
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist">{syinq.positioning}</p>
            <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-mist">{syinq.role}</p>
          </div>
          <div className="flex flex-wrap gap-3 xl:justify-end">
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

      {/* Where it started, beside what shipped. */}
      <Aim target="img" className="mt-6 py-10">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <h2 className="display-wide text-2xl font-bold text-stock">From notebook to app</h2>
        <p className="mt-3 max-w-[58ch] text-mist">{syinq.sketchStory}</p>
        <ul aria-label="Sketches beside the app" className="rail rail-bare -mx-4 mt-8 flex gap-8 overflow-x-auto px-4 pb-4 pt-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-12 lg:overflow-visible lg:px-0">
          {syinq.sketches.map((p, i) => (
            <li key={p.label} className="w-[min(300px,82vw)] shrink-0 lg:w-auto">
              <Fade className="h-full" delay={i * 0.15}>
                <p className="display-wide text-[19px] font-bold text-stock">{p.label}</p>
                <div className="mt-4 grid grid-cols-2 items-start gap-3">
                  <figure>
                    <Image src={p.sketch} alt={`Notebook sketch: ${p.label}`} width={p.sw} height={p.sh} sizes="(max-width: 1024px) 45vw, 190px" className="lift h-auto w-full rounded-[10px]" />
                    <figcaption className="data mt-2 text-[11px] text-mist">Sketch</figcaption>
                  </figure>
                  <figure>
                    <Image src={p.app} alt={`SYINQ app: ${p.label}`} width={560} height={p.ah} sizes="(max-width: 1024px) 45vw, 190px" className="lift h-auto w-full rounded-[10px]" />
                    <figcaption className="data mt-2 text-[11px] text-mist">In the app</figcaption>
                  </figure>
                </div>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
      </Aim>

      {/* The live website, scrolling on hover like the client sites. */}
      <Fade className="relative mx-auto mt-10 max-w-[960px] px-4 sm:px-6">
        <ScrollFrame src="/work/syinq/site.jpg" alt="Full syinq.com home page" label="syinq.com" height={520} sizes="(max-width: 1024px) 100vw, 960px" />
        <div className="absolute -bottom-6 right-2 hidden w-[132px] sm:block">
          <Phone src="/work/syinq/site-mobile.jpg" alt="syinq.com on a phone" w={520} h={1125} />
        </div>
      </Fade>

      {/* The app, played as stories on a phone. */}
      <div className="mx-auto mt-24 max-w-page px-4 sm:px-6 lg:px-10">
        <StoryPhone screens={syinq.screens} list />
      </div>

      <div className="mx-auto mt-16 grid max-w-page gap-x-10 gap-y-12 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
        <div>
          <h2 className="display-wide text-2xl font-bold text-stock">The trust layer</h2>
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
          <h2 className="display-wide text-2xl font-bold text-stock">The ride, end to end</h2>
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
          <h2 className="display-wide text-2xl font-bold text-stock">What I own</h2>
          <ul className="mt-5 space-y-3 text-mist">
            {syinq.owned.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

    </section>
  );
}
