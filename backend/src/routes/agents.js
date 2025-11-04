import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';
import { searchProperties } from '../repositories/properties.js';
import { listRoomTypes } from '../repositories/roomTypes.js';
import { createBooking } from '../repositories/bookings.js';

const router = Router();

router.get('/', requireAuth, requireRole('agent', 'admin'), (req, res) => {
  res.json({ items: [], total: 0 });
});

router.get('/search', requireAuth, requireRole('agent', 'admin'), async (req, res) => {
  const { q, city, limit, offset } = req.query;
  const props = await searchProperties({ q, city, limit: Number(limit) || 50, offset: Number(offset) || 0 });
  // attach room types per property (simple N+1 for now)
  const items = [];
  for (const p of props) {
    const rts = await listRoomTypes({ propertyId: p.id, limit: 50, offset: 0 });
    items.push({ ...p, room_types: rts });
  }
  res.json({ items, total: items.length });
});

router.post('/book', requireAuth, requireRole('agent', 'admin'), async (req, res) => {
  const { propertyId, roomId = null, guestName, checkIn, checkOut, totalAmount } = req.body || {};
  if (!propertyId || !guestName || !checkIn || !checkOut) {
    return res.status(400).json({ error: 'propertyId, guestName, checkIn, checkOut required' });
  }
  const created = await createBooking({ propertyId, roomId, guestName, checkIn, checkOut, source: 'agent', status: 'created', totalAmount });
  res.status(201).json({ bookingId: created.id, status: created.status });
});

export default router;


