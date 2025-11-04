import { Router } from 'express';
import { getOverallMetrics, getDailyTimeseries } from '../repositories/analytics.js';

const router = Router();

router.get('/metrics', async (req, res) => {
  const { from, to, propertyId } = req.query;
  const start = from || new Date(Date.now() - 6 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const end = to || new Date().toISOString().slice(0, 10);
  const metrics = await getOverallMetrics({ from: start, to: end, propertyId: propertyId ? Number(propertyId) : null });
  res.json(metrics);
});

router.get('/timeseries', async (req, res) => {
  const { from, to, propertyId } = req.query;
  const start = from || new Date(Date.now() - 6 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const end = to || new Date().toISOString().slice(0, 10);
  const rows = await getDailyTimeseries({ from: start, to: end, propertyId: propertyId ? Number(propertyId) : null });
  res.json({ items: rows });
});

export default router;


