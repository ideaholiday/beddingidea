import { useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { useToast } from '../../components/Toast';
import Alert from '../../components/Alert';
import { useRouter } from 'next/router';

export default function NewPartner() {
  const router = useRouter();
  const { notify } = useToast();
  const [userId, setUserId] = useState('');
  const [legalName, setLegalName] = useState('');
  const [gst, setGst] = useState('');
  const [pan, setPan] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/partners', {
        method: 'POST',
        body: JSON.stringify({ userId: Number(userId), legalName, gst, pan })
      });
      notify('Partner created');
      router.push('/partners');
    } catch (e) {
      setError(e.message);
      notify(e.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <RequireAuth roles={['admin']}>
      <DashboardLayout>
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">New Partner</h1>
        <form onSubmit={onSubmit} className="grid gap-3 max-w-md">
          <input className="border p-2" placeholder="User ID" value={userId} onChange={e => setUserId(e.target.value)} />
          <input className="border p-2" placeholder="Legal Name" value={legalName} onChange={e => setLegalName(e.target.value)} />
          <input className="border p-2" placeholder="GST" value={gst} onChange={e => setGst(e.target.value)} />
          <input className="border p-2" placeholder="PAN" value={pan} onChange={e => setPan(e.target.value)} />
          <button className="bg-blue-600 text-white px-4 py-2" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
          {error && <Alert message={error} />}
        </form>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


