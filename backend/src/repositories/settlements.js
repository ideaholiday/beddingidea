import { query } from '../db/index.js';

export async function getSettlements({ partnerId, from = null, to = null }) {
  const params = [partnerId];
  let dateCond = '';
  if (from) { params.push(from); dateCond += ` AND (settled_at IS NULL OR settled_at >= $${params.length})`; }
  if (to) { params.push(to); dateCond += ` AND (settled_at IS NULL OR settled_at <= $${params.length})`; }
  const sql = `SELECT id, year, week, commission_rate, gross_amount, commission_amount, net_payout, status, reference, settled_at
               FROM settlements WHERE partner_id = $1 ${dateCond}
               ORDER BY year DESC, week DESC`;
  const { rows } = await query(sql, params);
  return rows;
}

export async function upsertSettlement({ partnerId, year, week, commissionRate, gross, commission, net, reference = null }) {
  const sql = `
    INSERT INTO settlements (partner_id, year, week, commission_rate, gross_amount, commission_amount, net_payout, status, reference, settled_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, 'settled', $8, NOW())
    ON CONFLICT (partner_id, year, week)
    DO UPDATE SET commission_rate = EXCLUDED.commission_rate,
                  gross_amount = EXCLUDED.gross_amount,
                  commission_amount = EXCLUDED.commission_amount,
                  net_payout = EXCLUDED.net_payout,
                  status = 'settled',
                  reference = EXCLUDED.reference,
                  settled_at = NOW()
    RETURNING id, year, week, status, reference, settled_at
  `;
  const params = [partnerId, year, week, commissionRate, gross, commission, net, reference];
  const { rows } = await query(sql, params);
  return rows[0];
}

export async function markSettlementPaid({ partnerId, year, week, reference = null }) {
  const sql = `
    UPDATE settlements
    SET status = 'paid', reference = COALESCE($4, reference)
    WHERE partner_id = $1 AND year = $2 AND week = $3
    RETURNING id, partner_id, year, week, status, reference, settled_at
  `;
  const { rows } = await query(sql, [partnerId, year, week, reference]);
  return rows[0];
}

export async function logSettlementAction({ partnerId, year, week, action, reference = null, actorUserId = null }) {
  const sql = `INSERT INTO settlement_audits (partner_id, year, week, action, reference, actor_user_id)
               VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, created_at`;
  const { rows } = await query(sql, [partnerId, year, week, action, reference, actorUserId]);
  return rows[0];
}


