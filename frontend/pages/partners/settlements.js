import { useEffect, useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { useToast } from '../../components/Toast';

export default function PartnerSettlements() {
  const { notify } = useToast();
  const [partnerId, setPartnerId] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [commissionRate, setCommissionRate] = useState('20');
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [settled, setSettled] = useState([]);
  const [editRef, setEditRef] = useState({});
  function exportCsv() {
    if (!items || items.length === 0) return;
    const header = ['Year','Week','Bookings','Gross','Commission','Net'];
    const rows = items.map(r => [r.year, r.week, r.num_bookings, r.gross_amount, r.commission_amount, r.net_payout]);
    const csv = [header, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `settlements_${partnerId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function load() {
    if (!partnerId) return;
    setError('');
    try {
      const params = new URLSearchParams();
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      if (commissionRate) params.set('commissionRate', String(Number(commissionRate) / 100));
      const res = await apiFetch(`/api/partners/${partnerId}/settlements?${params.toString()}`);
      setItems(res.items || []);
      setSettled(res.settled || []);
      notify('Settlements loaded');
    } catch (e) {
      setError(e.message);
      notify(e.message, 'error');
    }
  }

  useEffect(() => { /* no-op until partnerId set */ }, []);

  return (
    <RequireAuth roles={['partner', 'admin']}>
      <DashboardLayout>
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Partner Settlements</h1>
        <div className="flex gap-2 mb-4">
          <input className="border p-2" placeholder="Partner ID" value={partnerId} onChange={e => setPartnerId(e.target.value)} />
          <input className="border p-2" placeholder="From (YYYY-MM-DD)" value={from} onChange={e => setFrom(e.target.value)} />
          <input className="border p-2" placeholder="To (YYYY-MM-DD)" value={to} onChange={e => setTo(e.target.value)} />
          <input className="border p-2" placeholder="Commission %" value={commissionRate} onChange={e => setCommissionRate(e.target.value)} />
          <button className="bg-blue-600 text-white px-4" onClick={load} disabled={!partnerId}>Load</button>
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <div className="flex justify-end mb-2">
          <button className="border px-3 py-1" onClick={exportCsv} disabled={!items.length}>Export CSV</button>
        </div>
        <table className="w-full border bg-white">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Year</th>
              <th className="text-left p-2">Week</th>
              <th className="text-left p-2">Bookings</th>
              <th className="text-left p-2">Gross</th>
              <th className="text-left p-2">Commission</th>
              <th className="text-left p-2">Net Payout</th>
              <th className="text-left p-2">Status</th>
              <th className="text-left p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r, idx) => {
              const s = settled.find(x => x.year === r.year && x.week === r.week);
              return (
                <tr key={idx} className="border-b">
                  <td className="p-2">{r.year}</td>
                  <td className="p-2">{r.week}</td>
                  <td className="p-2">{r.num_bookings}</td>
                  <td className="p-2">₹{r.gross_amount}</td>
                  <td className="p-2">₹{r.commission_amount}</td>
                  <td className="p-2">₹{r.net_payout}</td>
                  <td className="p-2">{s ? `${s.status || 'settled'}${s.reference ? ` (${s.reference})` : ''}` : 'Pending'}</td>
                  <td className="p-2">
                    {s ? (
                      s.status === 'settled' ? (
                        <div className="flex gap-2 items-center">
                          <input className="border p-1" placeholder="Payment ref (optional)"
                                 value={editRef[`${r.year}-${r.week}`] || ''}
                                 onChange={e => setEditRef(prev => ({ ...prev, [`${r.year}-${r.week}`]: e.target.value }))} />
                          <button className="bg-blue-600 text-white px-3 py-1" onClick={async () => {
                          try {
                              await apiFetch(`/api/partners/${partnerId}/settlements/paid`, {
                                method: 'POST',
                                body: JSON.stringify({ year: r.year, week: r.week, reference: editRef[`${r.year}-${r.week}`] || undefined })
                              });
                            notify('Marked paid');
                            await load();
                          } catch (e) { notify(e.message, 'error'); }
                          }}>Mark Paid</button>
                        </div>
                      ) : null
                    ) : (
                      <div className="flex gap-2 items-center">
                        <input className="border p-1" placeholder="Settlement ref (optional)"
                               value={editRef[`${r.year}-${r.week}`] || ''}
                               onChange={e => setEditRef(prev => ({ ...prev, [`${r.year}-${r.week}`]: e.target.value }))} />
                        <button className="bg-green-600 text-white px-3 py-1" onClick={async () => {
                          try {
                            await apiFetch(`/api/partners/${partnerId}/settlements/settle`, {
                              method: 'POST',
                              body: JSON.stringify({
                                year: r.year,
                                week: r.week,
                                commissionRate: Number(commissionRate) / 100,
                                grossAmount: Number(r.gross_amount),
                                reference: editRef[`${r.year}-${r.week}`] || undefined
                              })
                            });
                            notify('Week settled');
                            await load();
                          } catch (e) { notify(e.message, 'error'); }
                        }}>Settle</button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


