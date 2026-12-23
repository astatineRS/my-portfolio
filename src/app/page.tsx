import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import ToolStrip from '@/components/ToolStrip';
import Syinq from '@/components/Syinq';
import Freekey from '@/components/Freekey';
import Services from '@/components/Services';
import CaseFiles from '@/components/CaseFiles';
import Social from '@/components/Social';
import Agents from '@/components/Agents';
import Craft from '@/components/Craft';
import Record from '@/components/Record';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <a href="#syinq" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lanyard focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Syinq />
        <Freekey />
        <Services />
        <CaseFiles />
        <Social />
        <ToolStrip />
        <Craft />
        <Agents />
        <Record />
        <Contact />
      </main>
    </>
  );
}
