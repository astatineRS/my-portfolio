import WorkIntro from '@/components/WorkIntro';
import Freekey from '@/components/Freekey';
import CaseFiles from '@/components/CaseFiles';
import Social from '@/components/Social';
import NextPage from '@/components/NextPage';
import { pageMeta } from '@/pageMeta';

export const metadata = pageMeta('work');

export default function Page() {
  return (
    <>
      <WorkIntro />
      <Freekey />
      <CaseFiles />
      <Social />
      <NextPage to="about" />
    </>
  );
}
