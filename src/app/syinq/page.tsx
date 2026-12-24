import Syinq from '@/components/Syinq';
import NextPage from '@/components/NextPage';
import { pageMeta } from '@/pageMeta';

export const metadata = pageMeta('syinq');

export default function Page() {
  return (
    <>
      <Syinq />
      <NextPage to="work" />
    </>
  );
}
