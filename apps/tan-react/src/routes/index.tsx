import { createFileRoute } from '@tanstack/react-router';

import { DebouncedSearch } from '../components/DebouncedSearch';
import { MachineCounter } from '../components/MachineCounter';

export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <>
      <h1 className='mb-2 text-3xl font-bold tracking-tight'>
        TanStack Start + React
      </h1>
      <p>
        A minimal TanStack Start application wired with{' '}
        <code>@tanstack/react-pacer</code> and <code>@bemedev/app</code>.
      </p>
      <MachineCounter />
      <DebouncedSearch />
    </>
  );
}
