import { useEffect, useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import Layout from '../../components/Layout';
import { apiFetch } from '../../lib/api';

export default function AgentSearch() {
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  async function search() {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (city) params.set('city', city);
      params.set('limit', String(pageSize));
      params.set('offset', String((page - 1) * pageSize));
      const res = await apiFetch(`/api/agents/search?${params.toString()}`);
      setItems(res.items || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { search(); }, [page, pageSize]);

  async function book(propertyId) {
    try {
      await apiFetch('/api/agents/book', {
        method: 'POST',
        body: JSON.stringify({ propertyId, guestName: 'Agent Guest', checkIn: '2025-12-01', checkOut: '2025-12-02', totalAmount: 0 })
      });
      alert('Booked!');
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <RequireAuth roles={['agent', 'admin']}>
      <Layout>
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Agent Search</h1>
        <div className="flex gap-2 mb-4">
          <input className="border p-2" placeholder="Search text" value={q} onChange={e => setQ(e.target.value)} />
          <input className="border p-2" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
          <button className="bg-blue-600 text-white px-4" onClick={() => { setPage(1); search(); }} disabled={loading}>{loading ? 'Searching…' : 'Search'}</button>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <button className="px-3 py-1 border" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={loading || page === 1}>Prev</button>
          <span>Page {page}</span>
          <button className="px-3 py-1 border" onClick={() => setPage(p => p + 1)} disabled={loading || items.length < pageSize}>Next</button>
          <select className="border p-1 ml-4" value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <div className="grid gap-4">
          {items.map(p => (
            <div key={p.id} className="border bg-white p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-gray-600">{p.city} • {p.country}</div>
                </div>
                <button className="bg-green-600 text-white px-3 py-1" onClick={() => book(p.id)}>Book</button>
              </div>
              {Array.isArray(p.room_types) && p.room_types.length > 0 ? (
                <div className="mt-2 text-sm">
                  Room types: {p.room_types.map(rt => `${rt.name} (${rt.capacity})`).join(', ')}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </main>
      </Layout>
    </RequireAuth>
  );
}


