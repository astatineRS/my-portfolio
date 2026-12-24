import { CalendarCheck } from '@phosphor-icons/react/dist/ssr';
import { contact, services } from '@/content';
import IdeaBoard from './IdeaBoard';
import SlingMail from './SlingMail';

export default function Contact() {
  const links = [
    { label: 'LinkedIn', href: contact.linkedin },
    { label: 'GitHub', href: contact.github },
    { label: 'Behance', href: contact.behance },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="overflow-x-clip bg-lanyard text-ink">
      <div className="mx-auto grid max-w-page gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10">
        <div>
          <h2 id="contact-title" className="display text-[clamp(2.4rem,5.2vw,4.4rem)] font-semibold leading-[1.02]">
            Got an idea? Put it on the board.
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg">{services.brief}</p>
          <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-ink mt-7">
            <CalendarCheck size={19} weight="bold" aria-hidden="true" /> Book a 45-min intro call
          </a>
          <SlingMail />
        </div>
        <IdeaBoard />
      </div>
      <footer className="border-t border-ink/15">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-5 text-[15px] sm:px-6 lg:px-10">
          <p>Raunak Shukla, Noida, India</p>
          <ul className="flex gap-6 font-semibold">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-2 underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </section>
  );
}
