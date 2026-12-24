import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { pages } from '@/content';

/* The way on from the bottom of a page. */
export default function NextPage({ to }: { to: keyof typeof pages }) {
  const p = pages[to];
  return (
    <nav aria-label="Next page" className="border-t border-line bg-field-deep">
      <Link href={p.path} className="group mx-auto flex max-w-page items-center justify-between gap-6 px-4 py-10 sm:px-6 lg:px-10">
        <span>
          <span className="block text-[15px] text-mist">Next</span>
          <span className="display mt-1 block text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.05] text-stock">{p.label}</span>
        </span>
        <ArrowRight size={32} aria-hidden="true" className="nudge shrink-0 text-lanyard" />
      </Link>
    </nav>
  );
}
