import { useMemo, useState } from 'react';
import { paginate } from '../lib/utils';

export function useSearch<T>(data: T[] | null, searchFn: (item: T, q: string) => boolean, pageSize = 8) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!query.trim()) return data;
    const q = query.toLowerCase();
    return data.filter((item) => searchFn(item, q));
  }, [data, query, searchFn]);

  const total = filtered.length;
  const rows = paginate(filtered, page, pageSize);
  const reset = () => { setQuery(''); setPage(1); };

  return { query, setQuery, page, setPage, total, rows, reset };
}
