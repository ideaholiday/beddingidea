import { query } from '../db/index.js';

export async function listProperties({ partnerId, ownerUserId = null, limit = 50, offset = 0 }) {
  const params = [];
  let where = '';
  if (partnerId) {
    params.push(partnerId);
    where = `WHERE partner_id = $${params.length}`;
  }
  if (ownerUserId) {
    params.push(ownerUserId);
    where += where ? ` AND partner_id IN (SELECT id FROM partners WHERE user_id = $${params.length})` : `WHERE partner_id IN (SELECT id FROM partners WHERE user_id = $${params.length})`;
  }
  params.push(limit, offset);
  const { rows } = await query(
    `SELECT id, partner_id, name, city, state, country, created_at
     FROM properties ${where}
     ORDER BY id DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return rows;
}

export async function createProperty({ partnerId, name, address = null, city = null, state = null, country = null, zip = null }) {
  const { rows } = await query(
    `INSERT INTO properties (partner_id, name, address, city, state, country, zip)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, partner_id, name, city, state, country, created_at`,
    [partnerId, name, address, city, state, country, zip]
  );
  return rows[0];
}

export async function searchProperties({ q, city, limit = 50, offset = 0 }) {
  const params = [];
  const conds = [];
  if (q) { params.push(`%${q}%`); conds.push(`(name ILIKE $${params.length})`); }
  if (city) { params.push(city); conds.push(`(city = $${params.length})`); }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  params.push(limit, offset);
  const { rows } = await query(
    `SELECT id, partner_id, name, city, state, country
     FROM properties ${where}
     ORDER BY id DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return rows;
}


