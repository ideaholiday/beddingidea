import { Router } from 'express';

const router = Router();

router.get('/:propertyId', (req, res) => {
  res.json({ propertyId: req.params.propertyId, images: [] });
});

router.post('/:propertyId', (req, res) => {
  res.status(201).json({ id: 1, status: 'added' });
});

export default router;


