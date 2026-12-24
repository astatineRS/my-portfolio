import AboutIntro from '@/components/AboutIntro';
import CodeMorph from '@/components/CodeMorph';
import PinBoard from '@/components/PinBoard';
import Craft from '@/components/Craft';
import ToolStrip from '@/components/ToolStrip';
import Record from '@/components/Record';
import NextPage from '@/components/NextPage';
import { pageMeta } from '@/pageMeta';

export const metadata = pageMeta('about');

const words = ['DESIGN', 'BUILD', 'SHIP'];

export default function Page() {
  return (
    <>
      <AboutIntro />
      <PinBoard words={words} label="A bed of metal pins pushing out the words design, build and ship" />
      <Record />
      <Craft />
      <CodeMorph />
      <ToolStrip />
      <NextPage to="syinq" />
    </>
  );
}
