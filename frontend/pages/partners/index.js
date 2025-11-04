import { useEffect, useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { TableSkeleton } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import Link from 'next/link';

export default function PartnersList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('desc');
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [verified, setVerified] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('limit', String(pageSize));
    params.set('offset', String((page - 1) * pageSize));
    if (q) params.set('q', q);
    if (verified !== '') params.set('verified', verified);
    setLoading(true);
    apiFetch(`/api/partners?${params.toString()}`)
      .then((r) => setItems(r.items || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, pageSize, q, verified]);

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
    <RequireAuth roles={['admin']}>
      <DashboardLayout>
      <main className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Partners</h1>
          <Link className="text-blue-600" href="/partners/new">New Partner</Link>
        </div>
        <div className="flex gap-2 mb-4">
          <input className="border p-2" placeholder="Search name/GST/PAN" value={q} onChange={e => { setQ(e.target.value); setPage(1); }} />
          <select className="border p-2" value={verified} onChange={e => { setVerified(e.target.value); setPage(1); }}>
            <option value="">Any verification</option>
            <option value="true">Verified</option>
            <option value="false">Not verified</option>
          </select>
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
          <EmptyState title="No partners" description="Create a new partner to get started." actionHref="/partners/new" actionText="New Partner" />
        ) : (
        <table className="w-full border bg-white">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('id')}>ID</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('legal_name')}>Legal Name</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('gst')}>GST</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('pan')}>PAN</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('verified')}>Verified</th>
            </tr>
          </thead>
          <tbody>
            {getSorted().map(p => (
              <tr key={p.id} className="border-b">
                <td className="p-2">{p.id}</td>
                <td className="p-2">{p.legal_name}</td>
                <td className="p-2">{p.gst || '-'}</td>
                <td className="p-2">{p.pan || '-'}</td>
                <td className="p-2">{p.verified ? 'Yes' : 'No'}</td>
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


