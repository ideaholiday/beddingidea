import { useEffect, useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { TableSkeleton } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import Link from 'next/link';

export default function PropertiesList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('desc');
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('limit', String(pageSize));
    params.set('offset', String((page - 1) * pageSize));
    if (q) params.set('q', q);
    if (city) params.set('city', city);
    setLoading(true);
    apiFetch(`/api/properties?${params.toString()}`)
      .then((r) => setItems(r.items || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, pageSize, q, city]);

  function toggleSort(key) {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  }
  function getSorted() {
    const arr = [...items];
    arr.sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      if (typeof va === 'number' && typeof vb === 'number') return sortDir === 'asc' ? va - vb : vb - va;
      const s = String(va).localeCompare(String(vb));
      return sortDir === 'asc' ? s : -s;
    });
    return arr;
  }
  return (
    <RequireAuth roles={['partner', 'admin']}>
      <DashboardLayout>
      <main className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Properties</h1>
          <Link className="text-blue-600" href="/properties/new">New Property</Link>
        </div>
        <div className="flex gap-2 mb-4">
          <input className="border p-2" placeholder="Search name" value={q} onChange={e => { setQ(e.target.value); setPage(1); }} />
          <input className="border p-2" placeholder="City" value={city} onChange={e => { setCity(e.target.value); setPage(1); }} />
        </div>
        <div className="flex items-center gap-2 mb-4">
          <button className="px-3 py-1 border" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
          <span>Page {page}</span>
          <button className="px-3 py-1 border" onClick={() => setPage(p => p + 1)} disabled={items.length < pageSize}>Next</button>
          <select className="border p-1 ml-4" value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
        {error && <p className="text-red-600">{error}</p>}
        {loading ? <TableSkeleton rows={5} /> : items.length === 0 ? (
          <EmptyState title="No properties" description="Create a property to continue." actionHref="/properties/new" actionText="New Property" />
        ) : (
        <table className="w-full border bg-white">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('id')}>ID</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('partner_id')}>Partner</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('name')}>Name</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('city')}>City</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('country')}>Country</th>
            </tr>
          </thead>
          <tbody>
            {getSorted().map(p => (
              <tr key={p.id} className="border-b">
                <td className="p-2">{p.id}</td>
                <td className="p-2">{p.partner_id}</td>
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.city || '-'}</td>
                <td className="p-2">{p.country || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


