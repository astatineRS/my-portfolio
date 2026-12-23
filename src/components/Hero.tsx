import { CalendarCheck, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import IdCard from './IdCard';
import { RevealText, Rise } from './motion';
import { briefMailto, contact, hero } from '@/content';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-page items-center gap-14 px-4 pb-16 pt-14 sm:px-6 md:pt-20 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-10 lg:pb-20">
        <div>
          <RevealText as="h1" text={hero.headline} className="display text-[clamp(2.9rem,6.4vw,5.6rem)] font-extrabold leading-[0.9] text-stock" />
          <Rise i={2}>
            <p className="mt-7 max-w-[52ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-mist">{hero.sub}</p>
            <p className="mt-6 text-[15px] font-semibold text-stock">{hero.status}</p>
            <p className="mt-1 text-[14px] text-mist">{hero.practice}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <CalendarCheck size={19} weight="bold" aria-hidden="true" /> Book a 45-min intro call
              </a>
              <a href={briefMailto} className="btn-ghost">
                <EnvelopeSimple size={19} aria-hidden="true" /> Email me
              </a>
            </div>
          </Rise>
        </div>

        <div className="pt-24 sm:pt-28 lg:pt-0">
          <IdCard />
        </div>
      </div>
    </section>
  );
}
