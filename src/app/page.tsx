import Agents from '@/components/Agents';
import Hero from '@/components/Hero';
import { Skills, SyinqPreview, WorkPreview } from '@/components/HomePreviews';
import Services from '@/components/Services';

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <SyinqPreview />
      <Agents />
      <WorkPreview />
      <Services />
    </>
  );
}
