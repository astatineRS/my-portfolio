import Image from 'next/image';
import { cases } from '@/content';
import { Header, Phone, ScrollFrame } from './filed';
import Fade from './Fade';
import Shot from './Shot';
import Stage from './Stage';
import { RevealText, Settle } from './motion';

export default function CaseFiles() {
  const { jjl, tattva, salon, news, village } = cases;
  return (
    <section id="clients" aria-labelledby="clients-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="clients-title" text="Client work, filed as it shipped." className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock" />
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist">
          Websites, apps, brands and packaging for founders and businesses. Live sites are linked; the rest come straight from my Figma files.
        </p>

        <Settle className="mt-16">
          <article id="jjl" aria-labelledby="jjl-t" className="scroll-mt-24 case grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div id="jjl-t">
              <Header c={jjl} big />
            </div>
            <Fade className="relative">
              <ScrollFrame src="/work/jjl/page.jpg" alt="Full Jhunjhunwala Legal home page" label="jhunjhunwalalegal.com" />
              <div className="absolute -bottom-6 right-3 hidden w-[120px] sm:block">
                <Phone src="/work/jjl/mobile.jpg" alt="Jhunjhunwala Legal on a phone" w={520} h={1125} />
              </div>
            </Fade>
          </article>
        </Settle>

        {/* 3Tattava: packaging leads, the system and storefront follow */}
        <Settle className="mt-20 md:mt-28">
        <article id="tattva" aria-labelledby="tattva-t" className="scroll-mt-24 case">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
            <div id="tattva-t">
              <Header c={tattva} big />
            </div>
            <Fade className="relative min-h-[260px] overflow-hidden rounded-[14px] bg-[#2a1a0e] lg:min-h-[340px]">
              <Image src="/work/tattva/packaging.jpg" alt="Shahjeet honey shilajit stick pack, front and back panels, in amber and brown" fill sizes="(max-width: 1024px) 100vw, 700px" className="object-contain p-4 sm:p-8" />
            </Fade>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
            <Fade className="relative">
              <ScrollFrame src="/work/tattva/live.jpg" alt="Full 3tattava.com home page: Verified Himalayan Shilajit, product range and where to find it" label="3tattava.com" height={520} />
              <div className="absolute -bottom-6 right-3 hidden w-[120px] sm:block">
                <Phone src="/work/tattva/mobile.jpg" alt="3Tattava on a phone" w={520} h={1125} />
              </div>
            </Fade>
            <div className="grid gap-5">
              <Shot src="/work/tattva/tokens.jpg" alt="3Tattava colour tokens: espresso, gold, honey, cream and forest green" w={1200} h={750} sizes="480px" cap="Colour tokens" />
              <Shot src="/work/tattva/cards.jpg" alt="Product cards for Shahjeet and RockResin in every state" w={1200} h={800} sizes="(max-width: 768px) 100vw, 480px" cap="Product cards, all states" />
            </div>
          </div>
        </article>
        </Settle>

        {/* SalonMate: the flow as a row of phones, dashboard below */}
        <Settle className="mt-20 md:mt-28">
        <article id="salon" aria-labelledby="salon-t" className="scroll-mt-24 case">
          <div id="salon-t" className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <Header c={salon} big />
            <Shot src="/work/salon/cover.jpg" alt="SalonMate cover: Salon Booking App UI Kit, 60 plus screens" w={1600} h={900} sizes="(max-width: 1024px) 100vw, 560px" />
          </div>
          <Stage className="mt-10">
          <Fade>
          <ol aria-label="SalonMate booking flow" className="rail rail-bare flex gap-4 overflow-x-auto p-5 sm:p-8 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:p-10">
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
                <p className="mt-3 w-fit rounded-[10px] bg-field-deep px-2.5 py-1 text-[13px] font-medium leading-snug text-stock">{cap}</p>
              </li>
            ))}
          </ol>
          </Fade>
          </Stage>
          <Shot className="mt-10" src="/work/salon/web.jpg" alt="SalonMate web dashboard listing nearby salons with filters for price, distance, rating and availability" w={1440} h={974} sizes="(max-width: 1280px) 100vw, 1200px" cap="Web dashboard" />
        </article>
        </Settle>

        {/* News and Village Angel, a pair of smaller files */}
        <div className="mt-20 grid gap-x-12 gap-y-20 md:mt-28 lg:grid-cols-[1.2fr_0.8fr]">
          <Settle>
          <article id="news" aria-labelledby="news-t" className="scroll-mt-24 case h-full">
            <div id="news-t">
              <Header c={news} />
            </div>
            <div className="mt-8 grid grid-cols-[1.35fr_1fr] gap-4">
              <Shot src="/work/news/home.jpg" alt="Newsletter news website home page with top stories and latest news" w={1200} h={1684} sizes="(max-width: 1024px) 55vw, 400px" />
              <div className="grid content-start gap-4">
                <Shot src="/work/news/article.jpg" alt="Article reading view with headline, byline and photo" w={400} h={500} sizes="(max-width: 1024px) 40vw, 280px" />
                <div className="grid grid-cols-2 gap-3">
                  <Shot src="/work/news/logo-a.jpg" alt="Daily Dose of Reality news logo, blue variant" w={500} h={500} sizes="140px" />
                  <Shot src="/work/news/logo-t.jpg" alt="Daily Dose of Reality news logo, pink variant" w={500} h={500} sizes="140px" />
                </div>
              </div>
            </div>
          </article>
          </Settle>

          <Settle delay={0.12} tilt={-1.6}>
          <article id="village" aria-labelledby="village-t" className="scroll-mt-24 case flex h-full flex-col">
            <div id="village-t">
              <Header c={village} />
            </div>
            <Fade className="relative mt-10 flex-1 pb-6">
              <Image src="/work/va/card-front.webp" alt="Village Angel gold credit card front with crown logo and chip" width={1200} height={757} sizes="(max-width: 1024px) 90vw, 420px" className="relative z-[1] h-auto w-[88%] -rotate-[4deg] rounded-[14px] shadow-[0_24px_40px_-20px_rgba(60,40,0,0.6)]" />
              <Image src="/work/va/card-back.webp" alt="Village Angel card back with magnetic strip and signature panel" width={1200} height={757} sizes="(max-width: 1024px) 90vw, 420px" className="-mt-[30%] ml-auto h-auto w-[88%] rotate-[3deg] rounded-[14px] shadow-[0_24px_40px_-20px_rgba(60,40,0,0.6)]" />
            </Fade>
          </article>
          </Settle>
        </div>

      </div>
    </section>
  );
}
