import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';

const router = Router();

router.get('/dashboard', requireAuth, requireRole('admin'), (req, res) => {
  res.json({ revenue: 0, occupancy: 0, payoutsPending: 0 });
});

router.post('/onboarding/approve', requireAuth, requireRole('admin'), (req, res) => {
  res.json({ approved: true });
});

export default router;


