import { query } from '../db/index.js';

export async function listBookings({ propertyId, status, from, to, guestName, limit = 50, offset = 0 }) {
  const params = [];
  const conds = [];
  if (propertyId) { params.push(propertyId); conds.push(`property_id = $${params.length}`); }
  if (status) { params.push(status); conds.push(`status = $${params.length}`); }
  if (from) { params.push(from); conds.push(`check_in >= $${params.length}`); }
  if (to) { params.push(to); conds.push(`check_out <= $${params.length}`); }
  if (guestName) { params.push(`%${guestName}%`); conds.push(`guest_name ILIKE $${params.length}`); }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  params.push(limit, offset);
  const { rows } = await query(
    `SELECT id, property_id, room_id, guest_name, check_in, check_out, source, status, total_amount, created_at
     FROM bookings ${where}
     ORDER BY id DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return rows;
}

export async function createBooking({ propertyId, roomId = null, guestName, checkIn, checkOut, source = 'partner', status = 'created', totalAmount = 0 }) {
  const { rows } = await query(
    `INSERT INTO bookings (property_id, room_id, guest_name, check_in, check_out, source, status, total_amount)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id, property_id, room_id, guest_name, check_in, check_out, source, status, total_amount, created_at`,
    [propertyId, roomId, guestName, checkIn, checkOut, source, status, totalAmount]
  );
  return rows[0];
}


