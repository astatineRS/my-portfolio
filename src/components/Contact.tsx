import { CalendarCheck, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import Barcode from './Barcode';
import { RevealText, Wipe } from './motion';
import { briefMailto, contact, services } from '@/content';

export default function Contact() {
  const links = [
    { label: 'LinkedIn', href: contact.linkedin },
    { label: 'GitHub', href: contact.github },
    { label: 'Behance', href: contact.behance },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-lanyard text-ink">
      <div className="mx-auto max-w-page px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <RevealText id="contact-title" text="Building something? Tell me about it." className="display max-w-[12ch] text-[clamp(3.2rem,9vw,7.5rem)] font-extrabold leading-[0.86]" />
        <p className="mt-8 max-w-[48ch] text-lg font-medium">{services.brief}</p>
        <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-semibold text-stock transition-transform duration-300 ease-out hover:-translate-y-px">
          <CalendarCheck size={19} weight="bold" aria-hidden="true" /> Book a 45-min intro call
        </a>
        <br />
        <a
          href={briefMailto}
          className="display-wide mt-8 inline-flex items-center gap-3 break-all text-[clamp(1.4rem,3.6vw,2.6rem)] font-bold underline decoration-2 underline-offset-[0.18em] hover:decoration-4"
        >
          <EnvelopeSimple size={36} weight="bold" aria-hidden="true" className="hidden shrink-0 sm:block" />
          {contact.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[17px] font-semibold">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Wipe className="mt-16 max-w-[520px]">
          <Barcode value="RAUNAK SHUKLA FOUNDER DESIGNER" height={64} className="w-full" />
        </Wipe>
      </div>
      <footer className="border-t border-ink/15">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-4 py-6 text-[14px] sm:px-6 lg:px-10">
          <p>Raunak Shukla, Noida, India</p>
          <p>Designed and built by me, with agents.</p>
        </div>
      </footer>
    </section>
  );
}
