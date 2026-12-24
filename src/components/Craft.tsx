import Research from './craft/Research';
import Flow from './craft/Flow';
import WireToUi from './craft/WireToUi';
import LogoBuild from './craft/LogoBuild';
import TypeColour from './craft/TypeColour';
import Easing from './craft/Easing';
import Route from './craft/Route';
import { RevealText, Settle } from './motion';

function Tile({
  title,
  note,
  children,
  className = '',
  tone = 'field',
}: {
  title: string;
  note: string;
  children: React.ReactNode;
  className?: string;
  tone?: 'field' | 'deep' | 'raise';
}) {
  const bg = tone === 'deep' ? 'bg-field-deep' : tone === 'raise' ? 'bg-field-raise' : 'bg-field';
  return (
    <Settle className={className} tilt={0.8}>
      <figure className={`flex h-full flex-col rounded-[14px] p-5 shadow-[inset_0_0_0_1px_var(--line)] sm:p-6 ${bg}`}>
        <div className="flex-1">{children}</div>
        <figcaption className="mt-5 border-t border-line pt-4">
          <p className="display-wide text-[19px] font-bold text-stock">{title}</p>
          <p className="mt-1 text-[14.5px] leading-snug text-mist">{note}</p>
        </figcaption>
      </figure>
    </Settle>
  );
}

export default function Craft() {
  return (
    <section id="craft" aria-labelledby="craft-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <RevealText id="craft-title" text="From research to production, live." className="display max-w-[20ch] text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] text-stock" />
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist">
          Every tile below is running in code, not a screenshot. It is the same chain I follow on every project: listen, map, wireframe, design the
          system, then make it move.
        </p>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <Tile className="lg:col-span-7" title="User research" note="Interview notes clustered into themes, re-enacted with the three behind SYINQ: cost, trust and timing." tone="deep">
            <Research />
          </Tile>
          <Tile className="lg:col-span-5" title="Logo design" note="Marks start on a grid with construction circles, then lose the scaffolding.">
            <LogoBuild />
          </Tile>
          <Tile className="lg:col-span-4" title="User flows" note="The journey mapped before a single screen is drawn." tone="raise">
            <Flow />
          </Tile>
          <Tile className="lg:col-span-4" title="Wireframe to UI" note="The SYINQ ride card, from grey boxes to the shipped component.">
            <WireToUi />
          </Tile>
          <Tile className="lg:col-span-4" title="Type and colour systems" note="Variable type and real client palettes: 3Tattava, SYINQ, Freekey." tone="deep">
            <TypeColour />
          </Tile>
          <Tile className="lg:col-span-8" title="Illustration and graphics" note="Drawn in code: a commute across the city, the picture SYINQ is built on." tone="deep">
            <Route />
          </Tile>
          <Tile className="lg:col-span-4" title="Motion" note="Same distance, different feel. Expo-out is why this page moves the way it does." tone="raise">
            <Easing />
          </Tile>
        </div>
      </div>
    </section>
  );
}
