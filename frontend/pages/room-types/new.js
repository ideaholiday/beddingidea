import { useState } from 'react';
import RequireAuth from '../../components/RequireAuth';
import DashboardLayout from '../../components/DashboardLayout';
import { apiFetch } from '../../lib/api';
import { useToast } from '../../components/Toast';
import Alert from '../../components/Alert';
import { useRouter } from 'next/router';

export default function NewRoomType() {
  const router = useRouter();
  const { notify } = useToast();
  const [propertyId, setPropertyId] = useState('');
  const [name, setName] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [capacity, setCapacity] = useState('2');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/room-types', {
        method: 'POST',
        body: JSON.stringify({
          propertyId: Number(propertyId),
          name,
          basePrice: basePrice ? Number(basePrice) : 0,
          capacity: capacity ? Number(capacity) : 2
        })
      });
      notify('Room type created');
      router.push('/room-types');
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
        <h1 className="text-2xl font-semibold mb-4">New Room Type</h1>
        <form onSubmit={onSubmit} className="grid gap-3 max-w-md">
          <input className="border p-2" placeholder="Property ID" value={propertyId} onChange={e => setPropertyId(e.target.value)} />
          <input className="border p-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input className="border p-2" placeholder="Base Price" value={basePrice} onChange={e => setBasePrice(e.target.value)} />
          <input className="border p-2" placeholder="Capacity" value={capacity} onChange={e => setCapacity(e.target.value)} />
          <button className="bg-blue-600 text-white px-4 py-2" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
          {error && <Alert message={error} />}
        </form>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


