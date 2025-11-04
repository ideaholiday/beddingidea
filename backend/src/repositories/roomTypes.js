import { query } from '../db/index.js';

export async function listRoomTypes({ propertyId, name, limit = 50, offset = 0 }) {
  const params = [];
  let where = '';
  if (propertyId) {
    params.push(propertyId);
    where = `WHERE property_id = $${params.length}`;
  }
  if (name) {
    params.push(`%${name}%`);
    where += where ? ` AND name ILIKE $${params.length}` : `WHERE name ILIKE $${params.length}`;
  }
  params.push(limit, offset);
  const { rows } = await query(
    `SELECT id, property_id, name, base_price, capacity
     FROM room_types ${where}
     ORDER BY id DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return rows;
}

export async function createRoomType({ propertyId, name, basePrice = 0, capacity = 2 }) {
  const { rows } = await query(
    `INSERT INTO room_types (property_id, name, base_price, capacity)
     VALUES ($1, $2, $3, $4)
     RETURNING id, property_id, name, base_price, capacity`,
    [propertyId, name, basePrice, capacity]
  );
  return rows[0];
}


