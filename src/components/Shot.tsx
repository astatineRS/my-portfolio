import Image from 'next/image';
import Fade from './Fade';

/* A screenshot with an optional caption, fading in on scroll. */
export default function Shot({ src, alt, w, h, cap, sizes = '(max-width: 1024px) 100vw, 800px', className = '' }: { src: string; alt: string; w: number; h: number; cap?: string; sizes?: string; className?: string }) {
  return (
    <figure className={className}>
      <Fade>
        <Image src={src} alt={alt} width={w} height={h} sizes={sizes} className="w-full rounded-[10px] object-cover" style={{ aspectRatio: `${w} / ${h}` }} />
      </Fade>
      {cap && <figcaption className="mt-2.5 text-[13px] text-mist">{cap}</figcaption>}
    </figure>
  );
}
