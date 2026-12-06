import { useEffect, useState } from 'react';

import { createCounterService } from '../machines/counter';

const buttonClass =
  'rounded-lg border border-line-strong bg-surface-raised px-3.5 py-2 transition-colors enabled:hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-45';

export function MachineCounter() {
  const [service] = useState(createCounterService);
  const [snapshot, setSnapshot] = useState(() => ({
    value: service.value,
    count: service.context?.count ?? 0,
  }));

  useEffect(() => {
    service.start();
    const subscription = service.subscribe(current => {
      setSnapshot({ value: current.value, count: current.context?.count ?? 0 });
    });

    return () => {
      subscription.unsubscribe();
      service.dispose();
    };
  }, [service]);

  const { value, count } = snapshot;
  const label = typeof value === 'string' ? value : JSON.stringify(value);
  const running = value === 'running';

  return (
    <section className='border-line bg-surface mt-8 rounded-xl border p-5'>
      <h2 className='mb-3 text-[1.1rem] font-semibold'>
        <code>@bemedev/app</code> state machine
      </h2>
      <p className='mb-3' data-testid='machine-value'>
        state: <strong>{label}</strong> · count: <strong>{count}</strong>
      </p>
      <div className='flex flex-wrap gap-2'>
        <button
          className={buttonClass}
          type='button'
          onClick={() => service.send(running ? 'STOP' : 'START')}
        >
          {running ? 'Stop' : 'Start'}
        </button>
        <button
          className={buttonClass}
          type='button'
          disabled={!running}
          onClick={() => service.send('DECREMENT')}
        >
          -1
        </button>
        <button
          className={buttonClass}
          type='button'
          disabled={!running}
          onClick={() => service.send('INCREMENT')}
        >
          +1
        </button>
        <button
          className={buttonClass}
          type='button'
          disabled={!running}
          onClick={() => service.send('RESET')}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
