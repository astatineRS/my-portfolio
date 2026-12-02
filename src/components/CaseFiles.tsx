import Image from 'next/image';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { cases, type CaseFile } from '@/content';

function Meta({ c }: { c: CaseFile }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] sm:grid-cols-3">
      <div>
        <dt className="data text-[11px] text-ink-soft">Role</dt>
        <dd className="font-semibold">{c.role}</dd>
      </div>
      <div>
        <dt className="data text-[11px] text-ink-soft">Status</dt>
        <dd className="font-semibold">{c.status}</dd>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <dt className="data text-[11px] text-ink-soft">Scope</dt>
        <dd className="font-semibold">{c.scope.join(', ')}</dd>
      </div>
    </dl>
  );
}

function Header({ c, big = false }: { c: CaseFile; big?: boolean }) {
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
        <Meta c={c} />
      </div>
    </div>
  );
}

/* A long page screenshot inside a browser frame. Hover or focus scrolls it. */
function ScrollFrame({ src, alt, height = 440, label }: { src: string; alt: string; height?: number; label: string }) {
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

function Phone({ src, alt, w = 520, h = 1125 }: { src: string; alt: string; w?: number; h?: number }) {
  return (
    <div className="overflow-hidden rounded-[26px] bg-ink p-[6px] shadow-[0_30px_50px_-30px_rgba(10,20,18,0.9)]">
      <Image src={src} alt={alt} width={w} height={h} sizes="220px" className="h-auto w-full rounded-[20px]" />
    </div>
  );
}

export default function CaseFiles() {
  const { freekey, jjl, tattva, salon, news, village } = cases;
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <h2 id="work-title" className="display max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock">
          Client work, filed as it shipped.
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist">
          Websites, apps, brands and packaging for founders and businesses. Live sites are linked; the rest come straight from my Figma files.
        </p>

        {/* Two live websites, side by side */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {[
            { c: freekey, shot: '/work/freekey/page.jpg', mobile: '/work/freekey/mobile.jpg', label: 'freekey.ai' },
            { c: jjl, shot: '/work/jjl/page.jpg', mobile: '/work/jjl/mobile.jpg', label: 'jhunjhunwalalegal.com' },
          ].map(({ c, shot, mobile, label }) => (
            <article key={c.id} aria-labelledby={`${c.id}-t`} className="stock flex flex-col p-5 sm:p-8">
              <div id={`${c.id}-t`}>
                <Header c={c} />
              </div>
              <div className="relative mt-8">
                <ScrollFrame src={shot} alt={`Full ${c.client} home page`} label={label} />
                <div className="absolute -bottom-6 right-3 hidden w-[120px] sm:block lg:w-[132px]">
                  <Phone src={mobile} alt={`${c.client} on a phone`} w={520} h={1125} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 3Tattava: packaging leads, the system and storefront follow */}
        <article aria-labelledby="tattva-t" className="stock mt-6 overflow-hidden">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div id="tattva-t" className="p-5 sm:p-8 lg:p-10">
              <Header c={tattva} big />
            </div>
            <div className="relative min-h-[260px] bg-[#2a1a0e]">
              <Image src="/work/tattva/packaging.jpg" alt="Shahjeet honey shilajit stick pack, front and back panels, in amber and brown" fill sizes="(max-width: 1024px) 100vw, 700px" className="object-contain p-4 sm:p-8" />
            </div>
          </div>
          <div className="grid gap-5 border-t border-ink/10 p-5 sm:p-8 md:grid-cols-[1.1fr_0.9fr] lg:p-10">
            <ScrollFrame src="/work/tattva/home.jpg" alt="3Tattava storefront home page: Performance Ayurveda" label="3Tattava storefront" height={520} />
            <div className="grid gap-5">
              <figure>
                <Image src="/work/tattva/tokens.jpg" alt="3Tattava colour tokens: espresso, gold, honey, cream and forest green" width={1200} height={750} sizes="(max-width: 768px) 100vw, 480px" className="h-auto w-full rounded-[10px] ring-1 ring-ink/10" />
                <figcaption className="mt-2 text-[13px] text-ink-soft">Colour tokens</figcaption>
              </figure>
              <figure>
                <Image src="/work/tattva/cards.jpg" alt="Product cards for Shahjeet and RockResin in every state" width={1200} height={800} sizes="(max-width: 768px) 100vw, 480px" className="h-auto w-full rounded-[10px]" />
                <figcaption className="mt-2 text-[13px] text-ink-soft">Product cards, all states</figcaption>
              </figure>
            </div>
          </div>
        </article>

        {/* SalonMate: the flow as a row of phones, dashboard below */}
        <article aria-labelledby="salon-t" className="stock mt-6 p-5 sm:p-8 lg:p-10">
          <div id="salon-t" className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <Header c={salon} big />
            <Image src="/work/salon/cover.jpg" alt="SalonMate cover: Salon Booking App UI Kit, 60 plus screens" width={1600} height={900} sizes="(max-width: 1024px) 100vw, 560px" className="h-auto w-full rounded-[10px]" />
          </div>
          <ol aria-label="SalonMate booking flow" className="rail -mx-5 mt-10 flex gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
            {[
              ['Home-Screen', 'Find a salon nearby'],
              ['Salon-Details-Screen', 'Salon details and services'],
              ['Stylist-Select-Screen', 'Pick a stylist'],
              ['Date-and-Time-Selection-Date-Select', 'Pick a date and slot'],
              ['Checkout-Screen', 'Review the booking'],
              ['Select-Payment-Successful', 'Paid and confirmed'],
            ].map(([f, cap]) => (
              <li key={f} className="w-[170px] shrink-0 lg:w-auto">
                <Phone src={`/work/salon/${f}.jpg`} alt={`SalonMate: ${cap}`} w={480} h={1039} />
                <p className="mt-3 text-[13px] font-medium leading-snug text-ink-soft">{cap}</p>
              </li>
            ))}
          </ol>
          <Image src="/work/salon/web.jpg" alt="SalonMate web dashboard listing nearby salons with filters for price, distance, rating and availability" width={1440} height={974} sizes="(max-width: 1280px) 100vw, 1100px" className="mt-8 h-auto w-full rounded-[10px] ring-1 ring-ink/10" />
        </article>

        {/* News and Village Angel, a pair of smaller files */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article aria-labelledby="news-t" className="stock p-5 sm:p-8">
            <div id="news-t">
              <Header c={news} />
            </div>
            <div className="mt-8 grid grid-cols-[1.35fr_1fr] gap-4">
              <Image src="/work/news/home.jpg" alt="Newsletter news website home page with top stories and latest news" width={1200} height={1684} sizes="(max-width: 1024px) 55vw, 400px" className="h-auto w-full rounded-[10px] ring-1 ring-ink/10" />
              <div className="grid content-start gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] ring-1 ring-ink/10">
                  <Image src="/work/news/article.jpg" alt="Article reading view with headline, byline and photo" fill sizes="(max-width: 1024px) 40vw, 280px" className="object-cover object-top" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Image src="/work/news/logo-a.jpg" alt="Daily Dose of Reality news logo, blue variant" width={500} height={500} sizes="140px" className="h-auto w-full rounded-[8px]" />
                  <Image src="/work/news/logo-t.jpg" alt="Daily Dose of Reality news logo, pink variant" width={500} height={500} sizes="140px" className="h-auto w-full rounded-[8px]" />
                </div>
              </div>
            </div>
          </article>

          <article aria-labelledby="village-t" className="stock flex flex-col p-5 sm:p-8">
            <div id="village-t">
              <Header c={village} />
            </div>
            <div className="relative mt-10 flex-1 pb-6">
              <Image src="/work/va/front-clean.jpg" alt="Village Angel gold credit card front with crown logo and chip" width={1200} height={757} sizes="(max-width: 1024px) 90vw, 420px" className="relative z-[1] h-auto w-[88%] -rotate-[4deg] rounded-[14px] shadow-[0_24px_40px_-20px_rgba(60,40,0,0.6)]" />
              <Image src="/work/va/back.jpg" alt="Village Angel card back with magnetic strip and signature panel" width={1200} height={757} sizes="(max-width: 1024px) 90vw, 420px" className="-mt-[30%] ml-auto h-auto w-[88%] rotate-[3deg] rounded-[14px] shadow-[0_24px_40px_-20px_rgba(60,40,0,0.6)]" />
            </div>
          </article>
        </div>

        {/* Marks */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-6">
          {[
            { src: '/work/marks/jjd.jpg', alt: 'JJD monogram in white script on navy', note: 'JJD monogram' },
            { src: '/work/marks/spurly-mark.jpg', alt: 'Spurly symbol, three rounded petals in mint on navy', note: 'Spurly symbol' },
            { src: '/work/marks/spurly-word.jpg', alt: 'Spurly wordmark in black with a blue swash', note: 'Spurly wordmark' },
          ].map((m) => (
            <figure key={m.src}>
              <Image src={m.src} alt={m.alt} width={600} height={600} sizes="(max-width: 640px) 32vw, 400px" className="aspect-square h-auto w-full rounded-[14px] object-cover" />
              <figcaption className="mt-3 text-[14px] text-mist">{m.note}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
