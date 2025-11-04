import { Router } from 'express';

const router = Router();

router.post('/upload', (req, res) => {
  res.status(201).json({ id: 1, status: 'uploaded' });
});

router.get('/:documentId', (req, res) => {
  res.json({ id: req.params.documentId, status: 'verified' });
});

export default router;


