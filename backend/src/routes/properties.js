import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';
import { listProperties, createProperty, searchProperties } from '../repositories/properties.js';

const router = Router();

router.get('/', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { partnerId, limit, offset, q, city, owned } = req.query;
  const pageLimit = Number(limit) || 50;
  const pageOffset = Number(offset) || 0;
  let items;
  if (q || city) {
    items = await searchProperties({ q, city, limit: pageLimit, offset: pageOffset });
  } else {
    const ownerUserId = owned === 'true' && req.user?.role === 'partner' ? req.user.id : null;
    items = await listProperties({ partnerId, ownerUserId, limit: pageLimit, offset: pageOffset });
  }
  res.json({ items, total: items.length });
});

router.post('/', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { partnerId, name, address, city, state, country, zip } = req.body || {};
  if (!partnerId || !name) return res.status(400).json({ error: 'partnerId and name required' });
  const created = await createProperty({ partnerId, name, address, city, state, country, zip });
  res.status(201).json(created);
});

export default router;


