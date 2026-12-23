import { CalendarCheck, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import { briefMailto, contact, services } from '@/content';
import { RevealText, Rise } from './motion';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line bg-field-deep py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="services-title" text={services.intro} className="display max-w-[16ch] text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock" />
        <ul aria-label="Services" className="mt-8 flex flex-wrap gap-2">
          {services.menu.map((m) => (
            <li key={m} className="rounded-full px-4 py-2 text-[15px] font-medium text-stock shadow-[inset_0_0_0_1px_var(--line)]">
              {m}
            </li>
          ))}
        </ul>

        <div className="mt-20 max-w-[60ch]">
          <h3 className="display-wide text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-tight text-stock">{services.heading}</h3>
          <p className="mt-4 text-lg leading-relaxed text-mist">{services.lead}</p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.packages.map((p, i) => (
            <li key={p.name}>
              <Rise i={i} className="stock flex h-full flex-col p-6">
                <h4 className="display-wide text-[21px] font-bold leading-tight">{p.name}</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.detail}</p>
                <p className="display mt-auto pt-6 text-[30px] font-extrabold leading-none">{p.price}</p>
              </Rise>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-lg text-stock">{services.promise}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <CalendarCheck size={19} weight="bold" aria-hidden="true" /> Book a 45-min intro call
          </a>
          <a href={briefMailto} className="btn-ghost">
            <EnvelopeSimple size={19} aria-hidden="true" /> {contact.email}
          </a>
        </div>
        <p className="mt-4 text-[15px] text-mist">{services.brief}</p>
      </div>
    </section>
  );
}
