import { Router } from 'express';

const router = Router();

router.get('/tickets', (req, res) => {
  res.json({ items: [] });
});

router.post('/tickets', (req, res) => {
  res.status(201).json({ id: 1, status: 'opened' });
});

export default router;


