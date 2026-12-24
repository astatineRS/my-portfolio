import { tools } from '@/content';
import LogoLoop from './bits/LogoLoop';

const logos = tools.map((t) => ({ src: t.logo, alt: '', title: t.name }));

/* Every tool I use daily, on a loop you can drag. Scrolling speeds it up. */
export default function ToolStrip() {
  return (
    <section className="border-y border-line bg-field-deep py-10 text-stock">
      <LogoLoop logos={logos} speed={70} logoHeight={34} gap={56} hoverSpeed={0} labels="inline" scaleOnHover scrollBoost={0.25} ariaLabel="Tools I use every day" />
    </section>
  );
}
