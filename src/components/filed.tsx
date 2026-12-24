import Image from 'next/image';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { type CaseFile } from '@/content';

export { default as ScrollFrame } from './ScrollFrame';

/* The parts every case file is built from. */
export function Fields({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] sm:grid-cols-3">
      {items.map(([k, v], i) => (
        <div key={k} className={i === 2 ? 'col-span-2 sm:col-span-1' : ''}>
          <dt className="data text-[12px] text-mist">{k}</dt>
          <dd className="font-semibold text-stock">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Header({ c, big = false }: { c: CaseFile; big?: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="display-wide text-[17px] font-bold text-stock">{c.client}</p>
        {c.href && (
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !gap-1.5 !px-4 !py-2.5 text-[13px]"
          >
            Visit live site <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
      <h3 className={`display mt-4 text-stock font-semibold leading-[1.05] ${big ? 'text-[clamp(1.8rem,3vw,2.6rem)]' : 'text-[clamp(1.6rem,2.4vw,2.1rem)]'}`}>{c.title}</h3>
      <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-mist">{c.summary}</p>
      <div className="mt-6">
        <Fields items={[['Role', c.role], ['Status', c.status], ['Scope', c.scope.join(', ')]]} />
      </div>
    </div>
  );
}

export function Phone({ src, alt, w = 520, h = 1117 }: { src: string; alt: string; w?: number; h?: number }) {
  return (
    <div className="lift overflow-hidden rounded-[26px] bg-[#050706] p-[6px] shadow-[inset_0_0_0_1.5px_rgba(238,241,236,0.3),0_30px_50px_-24px_rgba(0,0,0,0.9)]">
      <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 640px) 45vw, 240px" className="h-auto w-full rounded-[20px]" />
    </div>
  );
}
