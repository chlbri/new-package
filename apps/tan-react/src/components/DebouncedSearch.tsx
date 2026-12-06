import { useDebouncedValue } from '@tanstack/react-pacer';
import { useState } from 'react';

export function DebouncedSearch() {
  const [_query, setQuery] = useState('');
  const [query] = useDebouncedValue(_query, { wait: 400 });

  return (
    <section className='border-line bg-surface mt-8 rounded-xl border p-5'>
      <h2 className='mb-3 text-[1.1rem] font-semibold'>
        <code>@tanstack/react-pacer</code> debounced value
      </h2>
      <input
        className='border-line-strong bg-input focus:border-accent w-full rounded-lg border px-3 py-2.5 text-inherit transition-colors outline-none placeholder:text-slate-500'
        type='search'
        placeholder='Type something…'
        value={_query}
        onChange={event => setQuery(event.target.value)}
      />
      <p className='mt-3'>
        immediate: <strong>{_query || '∅'}</strong> · debounced:{' '}
        <strong>{query || '∅'}</strong>
      </p>
    </section>
  );
}
