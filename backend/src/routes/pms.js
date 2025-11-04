import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';
import { listBookings, createBooking } from '../repositories/bookings.js';

const router = Router();

router.get('/bookings', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { propertyId, status, from, to, guestName, limit, offset } = req.query;
  const items = await listBookings({ propertyId, status, from, to, guestName, limit: Number(limit) || 50, offset: Number(offset) || 0 });
  res.json({ items, total: items.length });
});

router.post('/bookings', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { propertyId, roomId, guestName, checkIn, checkOut, totalAmount } = req.body || {};
  if (!propertyId || !guestName || !checkIn || !checkOut) {
    return res.status(400).json({ error: 'propertyId, guestName, checkIn, checkOut required' });
  }
  const created = await createBooking({ propertyId, roomId, guestName, checkIn, checkOut, totalAmount });
  res.status(201).json(created);
});

router.get('/rooms', requireAuth, requireRole('partner', 'admin'), (req, res) => {
  res.json({ items: [], total: 0 });
});

export default router;


