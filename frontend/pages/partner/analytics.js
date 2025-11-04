import { useEffect, useMemo, useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';

export default function PartnerAnalytics() {
  const [properties, setProperties] = useState([]);
  const [propertyId, setPropertyId] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [data, setData] = useState(null);
  const [series, setSeries] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/properties?limit=100&owned=true')
      .then(r => setProperties(r.items || []))
      .catch(() => {});
  }, []);

  async function load() {
    setError('');
    try {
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
    } catch (e) {
      setError(e.message);
    }
  }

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
    <RequireAuth roles={['partner', 'admin']}>
      <DashboardLayout>
      <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
        <h1>Property Analytics</h1>
        <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
          <select value={propertyId} onChange={e => setPropertyId(e.target.value)}>
            <option value="">Select property</option>
            {properties.map(p => <option key={p.id} value={p.id}>{p.name} (#{p.id})</option>)}
          </select>
          <input placeholder="From (YYYY-MM-DD)" value={from} onChange={e => setFrom(e.target.value)} />
          <input placeholder="To (YYYY-MM-DD)" value={to} onChange={e => setTo(e.target.value)} />
          <button onClick={load} disabled={!propertyId}>Load</button>
        </div>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        {data ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
            <div style={{ background: '#fff', padding: 12, border: '1px solid #eee' }}>
              <div>Revenue</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>₹{data.revenue}</div>
            </div>
            <div style={{ background: '#fff', padding: 12, border: '1px solid #eee' }}>
              <div>Occupancy</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{(data.occupancyRate * 100).toFixed(1)}%</div>
            </div>
            <div style={{ background: '#fff', padding: 12, border: '1px solid #eee' }}>
              <div>ADR / RevPAR</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>₹{data.adr} / ₹{data.revpar}</div>
            </div>
          </div>
        ) : null}
        <div style={{ marginTop: 12 }}>
          <div style={{ marginBottom: 6, color: '#555' }}>Revenue (blue) and Occupancy (green)</div>
          {chart}
        </div>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


