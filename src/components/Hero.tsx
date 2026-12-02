import { ArrowDownRight, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import IdCard from './IdCard';
import { RevealText, Rise } from './motion';
import { contact } from '@/content';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-page items-center gap-14 px-4 pb-16 pt-14 sm:px-6 md:pt-20 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-10 lg:pb-20">
        <div>
          <RevealText as="h1" text="Founder who designs and ships." className="display text-[clamp(3.6rem,10.5vw,8.4rem)] font-extrabold leading-[0.86] text-stock" />
          <Rise i={4}>
          <p className="mt-7 max-w-[34ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-mist">
            I built SYINQ, design products and websites for clients, and run my work through AI agents.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="btn-primary">
              <EnvelopeSimple size={19} weight="bold" aria-hidden="true" /> Email me
            </a>
            <a href="#work" className="btn-ghost">
              See the work <ArrowDownRight size={18} aria-hidden="true" />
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
