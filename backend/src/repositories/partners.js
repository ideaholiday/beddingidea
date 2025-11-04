import { query } from '../db/index.js';

export async function listPartners({ q, verified, limit = 50, offset = 0 } = {}) {
  const params = [];
  const conds = [];
  if (q) {
    params.push(`%${q}%`);
    conds.push(`(legal_name ILIKE $${params.length} OR gst ILIKE $${params.length} OR pan ILIKE $${params.length})`);
  }
  if (typeof verified !== 'undefined' && verified !== null && verified !== '') {
    params.push(verified === 'true' || verified === true);
    conds.push(`verified = $${params.length}`);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  params.push(limit, offset);
  const { rows } = await query(
    `SELECT id, legal_name, gst, pan, verified, created_at FROM partners ${where} ORDER BY id DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return rows;
}

export async function createPartner({ userId, legalName, gst = null, pan = null }) {
  const { rows } = await query(
    'INSERT INTO partners (user_id, legal_name, gst, pan) VALUES ($1, $2, $3, $4) RETURNING id, legal_name, gst, pan, verified, created_at',
    [userId, legalName, gst, pan]
  );
  return rows[0];
}


