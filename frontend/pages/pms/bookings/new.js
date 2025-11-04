import { useEffect, useState } from 'react';
import RequireAuth from '../../../components/RequireAuth';
import DashboardLayout from '../../../components/DashboardLayout';
import { apiFetch } from '../../../lib/api';
import { useToast } from '../../../components/Toast';
import Alert from '../../../components/Alert';
import { useRouter } from 'next/router';

export default function NewBooking() {
  const router = useRouter();
  const { notify } = useToast();
  const [propertyId, setPropertyId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [roomTypeId, setRoomTypeId] = useState('');
  const [guestName, setGuestName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [properties, setProperties] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);

  useEffect(() => {
    apiFetch('/api/properties').then(r => setProperties(r.items || [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (!propertyId) return;
    apiFetch(`/api/room-types?propertyId=${propertyId}`).then(r => setRoomTypes(r.items || [])).catch(() => {});
  }, [propertyId]);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiFetch('/api/pms/bookings', {
        method: 'POST',
        body: JSON.stringify({
          propertyId: Number(propertyId),
          roomId: roomId ? Number(roomId) : null,
          guestName,
          checkIn,
          checkOut,
          totalAmount: totalAmount ? Number(totalAmount) : 0
        })
      });
      notify('Booking created');
      router.push('/pms/bookings');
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
        <h1 className="text-2xl font-semibold mb-4">New Booking</h1>
        <form onSubmit={onSubmit} className="grid gap-3 max-w-md">
          <select className="border p-2" value={propertyId} onChange={e => setPropertyId(e.target.value)}>
            <option value="">Select Property</option>
            {properties.map(p => <option key={p.id} value={p.id}>{p.name} (#{p.id})</option>)}
          </select>
          <input className="border p-2" placeholder="Room ID (optional)" value={roomId} onChange={e => setRoomId(e.target.value)} />
          <select className="border p-2" value={roomTypeId} onChange={e => setRoomTypeId(e.target.value)}>
            <option value="">Select Room Type (optional)</option>
            {roomTypes.map(rt => <option key={rt.id} value={rt.id}>{rt.name} (#{rt.id})</option>)}
          </select>
          <input className="border p-2" placeholder="Guest Name" value={guestName} onChange={e => setGuestName(e.target.value)} />
          <input className="border p-2" placeholder="Check-in (YYYY-MM-DD)" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
          <input className="border p-2" placeholder="Check-out (YYYY-MM-DD)" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
          <input className="border p-2" placeholder="Total Amount" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} />
          <button className="bg-blue-600 text-white px-4 py-2" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
          {error && <Alert message={error} />}
        </form>
      </main>
      </DashboardLayout>
    </RequireAuth>
  );
}


