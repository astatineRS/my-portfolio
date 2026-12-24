import { work } from '@/content';
import SiteBrowser from './SiteBrowser';
import { RevealText } from './motion';

export default function WorkIntro() {
  return (
    <section aria-labelledby="work-title" className="pb-16 pt-20 md:pb-20 md:pt-28">
      <div className="mx-auto grid max-w-page gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10">
        <div>
        <RevealText as="h1" id="work-title" text={work.title} className="display max-w-[20ch] text-[clamp(2.6rem,5.6vw,4.75rem)] font-semibold leading-[1.05] text-stock" />
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist">{work.lead}</p>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-3">
          {work.jump.map((j) => (
            <a key={j.href} href={j.href} className="btn-ghost !py-2.5 text-[15px]">
              {j.label}
            </a>
          ))}
        </nav>
        </div>
        <SiteBrowser />
      </div>
    </section>
  );
}
