import { Pool } from 'pg';
import { env } from '../config/env.js';

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  user: env.db.user,
  password: env.db.password
});

export async function query(sql, params = []) {
  let client;
  try {
    client = await pool.connect();
    const result = await client.query(sql, params);
    return result;
  } catch (err) {
    if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      const dbError = new Error('Database connection failed. Is PostgreSQL running?');
      dbError.statusCode = 503;
      dbError.code = 'DB_CONNECTION_ERROR';
      throw dbError;
    }
    throw err;
  } finally {
    if (client) client.release();
  }
}

export async function healthcheck() {
  const { rows } = await query('SELECT 1 as ok');
  return rows[0]?.ok === 1;
}


