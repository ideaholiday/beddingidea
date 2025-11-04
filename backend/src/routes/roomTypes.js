import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';
import { listRoomTypes, createRoomType } from '../repositories/roomTypes.js';

const router = Router();

router.get('/', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { propertyId, name, limit, offset } = req.query;
  const items = await listRoomTypes({ propertyId, name, limit: Number(limit) || 50, offset: Number(offset) || 0 });
  res.json({ items, total: items.length });
});

router.post('/', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { propertyId, name, basePrice, capacity } = req.body || {};
  if (!propertyId || !name) return res.status(400).json({ error: 'propertyId and name required' });
  const created = await createRoomType({ propertyId, name, basePrice, capacity });
  res.status(201).json(created);
});

export default router;


