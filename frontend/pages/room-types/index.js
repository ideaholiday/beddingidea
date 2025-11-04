import { useEffect, useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { TableSkeleton } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import Link from 'next/link';

export default function RoomTypesList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('desc');
  const [error, setError] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [name, setName] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  useEffect(() => {
    const params = new URLSearchParams();
    if (propertyId) params.set('propertyId', propertyId);
    if (name) params.set('name', name);
    params.set('limit', String(pageSize));
    params.set('offset', String((page - 1) * pageSize));
    setLoading(true);
    apiFetch(`/api/room-types?${params.toString()}`)
      .then((r) => setItems(r.items || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, pageSize, propertyId, name]);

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
          <h1 className="text-2xl font-semibold">Room Types</h1>
          <Link className="text-blue-600" href="/room-types/new">New Room Type</Link>
        </div>
        <div className="flex gap-2 mb-4">
          <input className="border p-2" placeholder="Property ID" value={propertyId} onChange={e => { setPropertyId(e.target.value); setPage(1); }} />
          <input className="border p-2" placeholder="Name" value={name} onChange={e => { setName(e.target.value); setPage(1); }} />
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
          <EmptyState title="No room types" description="Create room types for your properties." actionHref="/room-types/new" actionText="New Room Type" />
        ) : (
        <table className="w-full border bg-white">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('id')}>ID</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('property_id')}>Property</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('name')}>Name</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('base_price')}>Base Price</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('capacity')}>Capacity</th>
            </tr>
          </thead>
          <tbody>
            {getSorted().map(rt => (
              <tr key={rt.id} className="border-b">
                <td className="p-2">{rt.id}</td>
                <td className="p-2">{rt.property_id}</td>
                <td className="p-2">{rt.name}</td>
                <td className="p-2">{rt.base_price}</td>
                <td className="p-2">{rt.capacity}</td>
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


