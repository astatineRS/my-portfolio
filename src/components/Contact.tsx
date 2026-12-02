import { EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import Barcode from './Barcode';
import { RevealText, Wipe } from './motion';
import { contact } from '@/content';

export default function Contact() {
  const links = [
    { label: 'LinkedIn', href: contact.linkedin },
    { label: 'GitHub', href: contact.github },
    { label: 'Behance', href: contact.behance },
    { label: 'Resume (PDF)', href: contact.resume },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-lanyard text-ink">
      <div className="mx-auto max-w-page px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <RevealText id="contact-title" text="Building something? Tell me about it." className="display max-w-[12ch] text-[clamp(3.2rem,9vw,7.5rem)] font-extrabold leading-[0.86]" />
        <a
          href={`mailto:${contact.email}`}
          className="display-wide mt-10 inline-flex items-center gap-3 break-all text-[clamp(1.4rem,3.6vw,2.6rem)] font-bold underline decoration-2 underline-offset-[0.18em] hover:decoration-4"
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
