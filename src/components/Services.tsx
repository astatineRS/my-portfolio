import { CalendarCheck } from '@phosphor-icons/react/dist/ssr';
import { contact, services } from '@/content';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <h2 id="services-title" className="display text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock">
          {services.heading}
        </h2>
        <ul className="mt-10 border-t border-line">
          {services.packages.map((p) => (
            <li key={p.name} className="price grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[1.1fr_1.4fr_auto] md:items-baseline">
              <h3 className="display text-[22px] font-semibold leading-tight text-stock">{p.name}</h3>
              <p className="max-w-[54ch] text-[15px] leading-relaxed text-mist">{p.detail}</p>
              <p className="display text-[22px] font-semibold leading-tight text-lanyard md:min-w-[230px] md:text-right">{p.price}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-[52ch] text-[17px] text-stock">{services.promise}</p>
          <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <CalendarCheck size={19} weight="bold" aria-hidden="true" /> Book a 45-min intro call
          </a>
        </div>
      </div>
    </section>
  );
}
