import { about } from '@/content';
import Image from 'next/image';
import Fade from './Fade';

export default function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="mx-auto grid max-w-page gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24 lg:px-10">
      <div>
        <h1 id="about-title" className="display text-[clamp(2.6rem,5.6vw,4.75rem)] font-semibold leading-[1.02] text-stock">
          {about.title}
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-mist">{about.lead}</p>
      </div>
      <Fade effect="mist" duration={1.8}>
        <Image src="/raunak.jpg" alt="Raunak Shukla, smiling, in a black and cream varsity jacket" width={800} height={1000} sizes="(max-width: 768px) 100vw, 560px" priority className="aspect-square w-full rounded-[14px] object-cover object-[50%_25%]" />
      </Fade>
    </section>
  );
}
