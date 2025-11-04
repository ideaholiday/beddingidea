import { useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { useToast } from '../../components/Toast';
import Alert from '../../components/Alert';
import { useRouter } from 'next/router';

export default function NewProperty() {
  const router = useRouter();
  const { notify } = useToast();
  const [partnerId, setPartnerId] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/properties', {
        method: 'POST',
        body: JSON.stringify({ partnerId: Number(partnerId), name, city, country })
      });
      notify('Property created');
      router.push('/properties');
    } catch (e) {
      setError(e.message);
      notify(e.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <RequireAuth roles={['partner', 'admin']}>
      <DashboardLayout>
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">New Property</h1>
        <form onSubmit={onSubmit} className="grid gap-3 max-w-md">
          <input className="border p-2" placeholder="Partner ID" value={partnerId} onChange={e => setPartnerId(e.target.value)} />
          <input className="border p-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input className="border p-2" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
          <input className="border p-2" placeholder="Country" value={country} onChange={e => setCountry(e.target.value)} />
          <button className="bg-blue-600 text-white px-4 py-2" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
          {error && <Alert message={error} />}
        </form>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


