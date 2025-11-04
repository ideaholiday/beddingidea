import { useEffect, useState } from 'react';
import RequireAuth from '../../../components/RequireAuth';
import DashboardLayout from '../../../components/DashboardLayout';
import { apiFetch } from '../../../lib/api';
import { TableSkeleton } from '../../../components/Skeleton';
import EmptyState from '../../../components/EmptyState';
import Link from 'next/link';

export default function BookingsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('desc');
  const [error, setError] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [status, setStatus] = useState('');
  const [guestName, setGuestName] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  useEffect(() => {
    const params = new URLSearchParams();
    if (propertyId) params.set('propertyId', propertyId);
    if (status) params.set('status', status);
    if (guestName) params.set('guestName', guestName);
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    params.set('limit', String(pageSize));
    params.set('offset', String((page - 1) * pageSize));
    setLoading(true);
    apiFetch(`/api/pms/bookings?${params.toString()}`)
      .then((r) => setItems(r.items || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, pageSize, propertyId, status, guestName, from, to]);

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
          <h1 className="text-2xl font-semibold">Bookings</h1>
          <Link className="text-blue-600" href="/pms/bookings/new">New Booking</Link>
        </div>
        <div className="grid md:grid-cols-5 gap-2 mb-4">
          <input className="border p-2" placeholder="Property ID" value={propertyId} onChange={e => { setPropertyId(e.target.value); setPage(1); }} />
          <select className="border p-2" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
            <option value="">Any status</option>
            <option value="created">Created</option>
            <option value="confirmed">Confirmed</option>
            <option value="checked_in">Checked In</option>
            <option value="checked_out">Checked Out</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <input className="border p-2" placeholder="Guest name" value={guestName} onChange={e => { setGuestName(e.target.value); setPage(1); }} />
          <input className="border p-2" placeholder="From (YYYY-MM-DD)" value={from} onChange={e => { setFrom(e.target.value); setPage(1); }} />
          <input className="border p-2" placeholder="To (YYYY-MM-DD)" value={to} onChange={e => { setTo(e.target.value); setPage(1); }} />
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
          <EmptyState title="No bookings" description="Create your first booking." actionHref="/pms/bookings/new" actionText="New Booking" />
        ) : (
        <table className="w-full border bg-white">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('id')}>ID</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('property_id')}>Property</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('guest_name')}>Guest</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('check_in')}>Dates</th>
              <th className="text-left p-2 cursor-pointer" onClick={() => toggleSort('status')}>Status</th>
            </tr>
          </thead>
          <tbody>
            {getSorted().map(b => (
              <tr key={b.id} className="border-b">
                <td className="p-2">{b.id}</td>
                <td className="p-2">{b.property_id}</td>
                <td className="p-2">{b.guest_name}</td>
                <td className="p-2">{b.check_in} → {b.check_out}</td>
                <td className="p-2">{b.status}</td>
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


