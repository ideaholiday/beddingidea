import { Router } from 'express';

const router = Router();

router.post('/create-order', (req, res) => {
  res.json({ orderId: 'razorpay_mock_order' });
});

router.post('/webhook', (req, res) => {
  res.json({ received: true });
});

export default router;


