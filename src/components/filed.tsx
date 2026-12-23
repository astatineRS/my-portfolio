import Image from 'next/image';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { type CaseFile } from '@/content';

/* The parts every case file is built from. */
export function Fields({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] sm:grid-cols-3">
      {items.map(([k, v], i) => (
        <div key={k} className={i === 2 ? 'col-span-2 sm:col-span-1' : ''}>
          <dt className="data text-[11px] text-ink-soft">{k}</dt>
          <dd className="font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Header({ c, big = false }: { c: CaseFile; big?: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="display-wide text-[17px] font-bold">{c.client}</p>
        {c.href && (
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-semibold text-stock transition-transform duration-300 ease-out hover:-translate-y-px"
          >
            Visit live site <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
      <h3 className={`display mt-4 font-extrabold leading-[0.92] ${big ? 'text-[clamp(2.4rem,5vw,4.2rem)]' : 'text-[clamp(2rem,3.6vw,3rem)]'}`}>{c.title}</h3>
      <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">{c.summary}</p>
      <div className="mt-6">
        <Fields items={[['Role', c.role], ['Status', c.status], ['Scope', c.scope.join(', ')]]} />
      </div>
    </div>
  );
}

/* A long page screenshot inside a browser frame. Hover or focus scrolls it. */
export function ScrollFrame({ src, alt, height = 440, label }: { src: string; alt: string; height?: number; label: string }) {
  return (
    <div
      className="scroll-frame group overflow-hidden rounded-[12px] bg-ink shadow-[0_30px_60px_-34px_rgba(10,20,18,0.8)]"
      tabIndex={0}
      aria-label={`${label}. Hover or focus to scroll the full page.`}
      style={{ ['--frame-h' as string]: `${height}px` }}
    >
      <div className="flex h-8 items-center gap-1.5 px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-stock/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-stock/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-stock/25" />
        <span className="data ml-3 truncate text-[11px] text-stock/60">{label}</span>
      </div>
      <div className="relative overflow-hidden" style={{ height }}>
        <Image src={src} alt={alt} width={1100} height={6400} sizes="(max-width: 1024px) 100vw, 640px" className="scroll-shot h-auto w-full" />
      </div>
    </div>
  );
}

export function Phone({ src, alt, w = 520, h = 1117 }: { src: string; alt: string; w?: number; h?: number }) {
  return (
    <div className="overflow-hidden rounded-[26px] bg-ink p-[6px] shadow-[0_30px_50px_-30px_rgba(10,20,18,0.9)]">
      <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 640px) 45vw, 240px" className="h-auto w-full rounded-[20px]" />
    </div>
  );
}
