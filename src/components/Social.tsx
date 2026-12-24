import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { social } from '@/content';
import { RevealText, Rise } from './motion';

export default function Social() {
  return (
    <section id="social" aria-labelledby="social-title" className="border-t border-line bg-field-deep py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="social-title" text={social.title} className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock" />
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist">{social.lead}</p>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {social.pages.map((p, i) => (
            <li key={p.handle}>
              <Rise i={i} className="outline-card group relative flex h-full flex-col rounded-[14px] p-6">
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="display-wide inline-flex items-center gap-2 break-all text-[21px] font-bold text-stock underline after:absolute after:inset-0 after:rounded-[14px]">
                  {p.handle} <ArrowUpRight size={18} aria-hidden="true" className="arrow-out shrink-0" />
                </a>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{p.note}</p>
              </Rise>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[68ch] text-lg leading-relaxed text-stock">{social.offer}</p>
      </div>
    </section>
  );
}
