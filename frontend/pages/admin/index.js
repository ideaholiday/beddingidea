import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';

export default function Admin() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [series, setSeries] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [properties, setProperties] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    apiFetch('/api/admin/dashboard').then(setData).catch((e) => setError(e.message));
  }, []);

  async function loadAnalytics(pushUrl = false) {
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    if (propertyId) params.set('propertyId', propertyId);
    const [m, ts] = await Promise.all([
      apiFetch(`/api/analytics/metrics?${params.toString()}`),
      apiFetch(`/api/analytics/timeseries?${params.toString()}`)
    ]);
    setData(m);
    setSeries(ts.items || []);
    if (pushUrl) {
      router.replace({ pathname: '/admin', query: Object.fromEntries(params.entries()) }, undefined, { shallow: true });
    }
  }

  useEffect(() => {
    const q = router.query || {};
    if (q.from) setFrom(String(q.from));
    if (q.to) setTo(String(q.to));
    if (q.propertyId) setPropertyId(String(q.propertyId));
    // load after state sync
    setTimeout(() => { loadAnalytics().catch(() => {}); }, 0);
  }, [router.isReady]);

  useEffect(() => {
    apiFetch('/api/properties?limit=100')
      .then(r => setProperties(r.items || []))
      .catch(() => {});
  }, []);

  const chart = useMemo(() => {
    if (!series.length) return null;
    const w = 600, h = 200, pad = 24;
    const maxRev = Math.max(1, ...series.map(s => s.revenue));
    const maxOcc = Math.max(1, ...series.map(s => (s.rooms ? s.occupied / s.rooms : 0)));
    const xStep = (w - pad * 2) / Math.max(1, series.length - 1);
    const revPoints = series.map((s, i) => {
      const x = pad + i * xStep;
      const y = pad + (h - pad * 2) * (1 - s.revenue / maxRev);
      return `${x},${y}`;
    }).join(' ');
    const occPoints = series.map((s, i) => {
      const occ = s.rooms ? s.occupied / s.rooms : 0;
      const x = pad + i * xStep;
      const y = pad + (h - pad * 2) * (1 - occ / maxOcc);
      return `${x},${y}`;
    }).join(' ');
    return (
      <svg width={w} height={h} style={{ background: '#fff', border: '1px solid #eee' }}>
        <polyline fill="none" stroke="#2563eb" strokeWidth="2" points={revPoints} />
        <polyline fill="none" stroke="#16a34a" strokeWidth="2" points={occPoints} />
      </svg>
    );
  }, [series]);
  return (
    <RequireAuth roles={['admin']}>
      <DashboardLayout>
      <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
        <h1>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
          <input placeholder="From (YYYY-MM-DD)" value={from} onChange={e => setFrom(e.target.value)} />
          <input placeholder="To (YYYY-MM-DD)" value={to} onChange={e => setTo(e.target.value)} />
          <select value={propertyId} onChange={e => setPropertyId(e.target.value)}>
            <option value="">All properties</option>
            {properties.map(p => (
              <option key={p.id} value={p.id}>{p.name} (#{p.id})</option>
            ))}
          </select>
          <button onClick={() => loadAnalytics(true)}>Load</button>
        </div>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        {data ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 12 }}>
            <Tile label="Revenue" value={`₹${data.revenue}`} color="#f43f5e" />
            <Tile label="Occupancy" value={`${(data.occupancyRate * 100).toFixed(1)}%`} color="#0ea5e9" />
            <Tile label="ADR" value={`₹${data.adr}`} color="#22c55e" />
            <Tile label="RevPAR" value={`₹${data.revpar}`} color="#a855f7" />
          </div>
        ) : (
          <p>Loading metrics…</p>
        )}
        <div style={{ marginTop: 12 }}>
          <div style={{ marginBottom: 6, color: '#555' }}>Revenue (blue) and Occupancy (green)</div>
          {chart}
        </div>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}

function Tile({ label, value, color }) {
  return (
    <div style={{ background: '#fff', padding: 12, border: '1px solid #eee', borderRadius: 8, display: 'grid', gap: 6 }}>
      <div style={{ color: '#6b7280', fontSize: 12 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: '#0b1020' }}>{value}</div>
      <div style={{ height: 4, borderRadius: 9999, background: color, opacity: .3 }} />
    </div>
  );
}


