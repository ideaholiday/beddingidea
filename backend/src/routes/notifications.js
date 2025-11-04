import { Router } from 'express';

const router = Router();

router.post('/send', (req, res) => {
  res.json({ sent: true });
});

export default router;


