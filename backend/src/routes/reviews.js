import { Router } from 'express';

const router = Router();

router.get('/:propertyId', (req, res) => {
  res.json({ propertyId: req.params.propertyId, items: [] });
});

router.post('/:propertyId', (req, res) => {
  res.status(201).json({ id: 1, status: 'submitted' });
});

export default router;


