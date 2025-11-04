import { query } from '../db/index.js';

// Helper to compute days between inclusive dates
function daysBetween(from, to) {
  const start = new Date(from);
  const end = new Date(to);
  return Math.max(0, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1);
}

export async function getOverallMetrics({ from, to, propertyId = null }) {
  // Revenue as sum of booking total_amount for bookings with any overlap in range
  const revenueSql = `
    SELECT COALESCE(SUM(total_amount), 0)::numeric(12,2) AS revenue
    FROM bookings
    WHERE status <> 'cancelled'
      AND (check_in <= $2::date AND check_out >= $1::date)
      ${propertyId ? 'AND property_id = $3' : ''}
  `;
  const revenueParams = propertyId ? [from, to, propertyId] : [from, to];
  const revenueRow = (await query(revenueSql, revenueParams)).rows[0];
  const revenue = Number(revenueRow?.revenue || 0);

  // Occupied room-nights: count for each day overlapped by a booking
  const occupiedSql = `
    WITH dates AS (
      SELECT gs::date AS d FROM generate_series($1::date, $2::date, interval '1 day') gs
    ),
    occ AS (
      SELECT d.d, COUNT(*) AS occupied
      FROM dates d
      JOIN bookings b ON b.status <> 'cancelled' AND b.check_in <= d.d AND b.check_out > d.d ${propertyId ? 'AND b.property_id = $3' : ''}
      GROUP BY d.d
    )
    SELECT COALESCE(SUM(occupied), 0) AS occupied_nights
    FROM occ
  `;
  const ocParams = propertyId ? [from, to, propertyId] : [from, to];
  const ocRow = (await query(occupiedSql, ocParams)).rows[0];
  const occupiedNights = Number(ocRow?.occupied_nights || 0);

  // Total room-nights available = num rooms * days
  const roomsRow = propertyId
    ? (await query('SELECT COUNT(*)::int AS rooms FROM rooms WHERE property_id = $1', [propertyId])).rows[0]
    : (await query('SELECT COUNT(*)::int AS rooms FROM rooms')).rows[0];
  const numRooms = Number(roomsRow?.rooms || 0);
  const totalRoomNights = numRooms * daysBetween(from, to);

  const occupancyRate = totalRoomNights > 0 ? occupiedNights / totalRoomNights : 0;
  const adr = occupiedNights > 0 ? revenue / occupiedNights : 0;
  const revpar = totalRoomNights > 0 ? revenue / totalRoomNights : 0;

  return {
    revenue: +revenue.toFixed(2),
    occupiedNights,
    totalRoomNights,
    occupancyRate: +occupancyRate.toFixed(4),
    adr: +adr.toFixed(2),
    revpar: +revpar.toFixed(2)
  };
}

export async function getDailyTimeseries({ from, to, propertyId = null }) {
  const sql = `
    WITH dates AS (
      SELECT gs::date AS d FROM generate_series($1::date, $2::date, interval '1 day') gs
    ),
    revenue AS (
      SELECT d.d, COALESCE(SUM(b.total_amount), 0)::numeric(12,2) AS revenue
      FROM dates d
      LEFT JOIN bookings b ON b.status <> 'cancelled' AND b.check_in = d.d ${propertyId ? 'AND b.property_id = $3' : ''}
      GROUP BY d.d
    ),
    occ AS (
      SELECT d.d, COUNT(*) AS occupied
      FROM dates d
      LEFT JOIN bookings b ON b.status <> 'cancelled' AND b.check_in <= d.d AND b.check_out > d.d ${propertyId ? 'AND b.property_id = $3' : ''}
      GROUP BY d.d
    ),
    rooms AS (
      SELECT COUNT(*)::int AS rooms FROM rooms ${propertyId ? 'WHERE property_id = $3' : ''}
    )
    SELECT r.d AS date,
           r.revenue,
           o.occupied,
           (SELECT rooms FROM rooms) AS rooms
    FROM revenue r
    JOIN occ o ON o.d = r.d
    ORDER BY r.d
  `;
  const params = propertyId ? [from, to, propertyId] : [from, to];
  const { rows } = await query(sql, params);
  return rows.map(r => ({
    date: r.date,
    revenue: Number(r.revenue || 0),
    occupied: Number(r.occupied || 0),
    rooms: Number(r.rooms || 0)
  }));
}


