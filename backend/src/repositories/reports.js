import { query } from '../db/index.js';

// Weekly settlements for a partner, based on bookings' total_amount and optional payments linkage
// Groups by ISO week (year-week). Uses booking.created_at as the settlement reference for simplicity.
export async function getPartnerWeeklySettlements({ partnerId, from = null, to = null }) {
  const params = [partnerId];
  let dateCond = '';
  if (from) { params.push(from); dateCond += ` AND b.created_at >= $${params.length}`; }
  if (to) { params.push(to); dateCond += ` AND b.created_at <= $${params.length}`; }

  const sql = `
    SELECT
      EXTRACT(ISOWEEK FROM b.created_at)::int AS week,
      EXTRACT(ISOYEAR FROM b.created_at)::int AS year,
      COUNT(*) AS num_bookings,
      COALESCE(SUM(b.total_amount), 0)::numeric(12,2) AS gross_amount
    FROM bookings b
    JOIN properties p ON p.id = b.property_id
    JOIN partners pr ON pr.id = p.partner_id
    WHERE pr.id = $1 ${dateCond}
    GROUP BY year, week
    ORDER BY year DESC, week DESC
  `;
  const { rows } = await query(sql, params);
  return rows;
}


