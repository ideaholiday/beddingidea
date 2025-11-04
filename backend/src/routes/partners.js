import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';
import { listPartners, createPartner } from '../repositories/partners.js';
import { getPartnerWeeklySettlements } from '../repositories/reports.js';
import { getSettlements, upsertSettlement, markSettlementPaid, logSettlementAction } from '../repositories/settlements.js';

const router = Router();

router.get('/', requireAuth, requireRole('admin'), async (req, res) => {
  const limit = Number(req.query.limit) || 50;
  const offset = Number(req.query.offset) || 0;
  const { q, verified } = req.query;
  const items = await listPartners({ q, verified, limit, offset });
  res.json({ items, total: items.length, limit, offset });
});

router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
  const { userId, legalName, gst, pan } = req.body || {};
  if (!userId || !legalName) return res.status(400).json({ error: 'userId and legalName required' });
  const created = await createPartner({ userId, legalName, gst, pan });
  res.status(201).json(created);
});

router.get('/:partnerId/settlements', requireAuth, requireRole('partner', 'admin'), async (req, res) => {
  const { from, to, commissionRate } = req.query;
  const partnerId = Number(req.params.partnerId);
  if (!partnerId) return res.status(400).json({ error: 'invalid partnerId' });
  const rate = commissionRate !== undefined ? Number(commissionRate) : 0.2; // default 20%
  const rows = await getPartnerWeeklySettlements({ partnerId, from, to });
  const items = rows.map(r => {
    const gross = Number(r.gross_amount || 0);
    const commission = +(gross * rate).toFixed(2);
    const net = +(gross - commission).toFixed(2);
    return { ...r, commission_rate: rate, commission_amount: commission, net_payout: net };
  });
  const settled = await getSettlements({ partnerId, from, to });
  res.json({ items, partnerId, settled });
});

router.post('/:partnerId/settlements/settle', requireAuth, requireRole('admin'), async (req, res) => {
  const partnerId = Number(req.params.partnerId);
  const { year, week, commissionRate, grossAmount, reference } = req.body || {};
  if (!partnerId || !year || !week || commissionRate === undefined || grossAmount === undefined) {
    return res.status(400).json({ error: 'partnerId, year, week, commissionRate, grossAmount required' });
  }
  const commission = +(Number(grossAmount) * Number(commissionRate)).toFixed(2);
  const net = +(Number(grossAmount) - commission).toFixed(2);
  const saved = await upsertSettlement({ partnerId, year, week, commissionRate, gross: Number(grossAmount), commission, net, reference: reference || null });
  await logSettlementAction({ partnerId, year, week, action: 'settled', reference: reference || null, actorUserId: req.user?.id || null });
  res.status(201).json(saved);
});

router.post('/:partnerId/settlements/paid', requireAuth, requireRole('admin'), async (req, res) => {
  const partnerId = Number(req.params.partnerId);
  const { year, week, reference } = req.body || {};
  if (!partnerId || !year || !week) return res.status(400).json({ error: 'partnerId, year, week required' });
  const row = await markSettlementPaid({ partnerId, year, week, reference: reference || null });
  if (!row) return res.status(404).json({ error: 'settlement not found' });
  await logSettlementAction({ partnerId, year, week, action: 'paid', reference: reference || null, actorUserId: req.user?.id || null });
  res.json(row);
});

export default router;


