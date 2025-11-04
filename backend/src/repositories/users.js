import { query } from '../db/index.js';

export async function findUserByEmail(email) {
  const { rows } = await query(
    'SELECT id, email, password_hash, role FROM users WHERE email = $1 LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

export async function createUser({ email, passwordHash, role }) {
  const { rows } = await query(
    'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role',
    [email, passwordHash, role]
  );
  return rows[0];
}


