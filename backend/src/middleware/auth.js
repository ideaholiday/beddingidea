import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  let jwtToken = scheme === 'Bearer' && token ? token : null;
  if (!jwtToken && req.cookies?.access_token) {
    jwtToken = req.cookies.access_token;
  }
  if (!jwtToken) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = jwt.verify(jwtToken, env.jwtSecret);
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

export function signToken(user) {
  const payload = { id: user.id, role: user.role, email: user.email };
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export function signRefreshToken(user) {
  const payload = { id: user.id, role: user.role, email: user.email };
  const secret = process.env.JWT_REFRESH_SECRET || env.jwtSecret;
  const expiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '30d';
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyRefreshToken(token) {
  const secret = process.env.JWT_REFRESH_SECRET || env.jwtSecret;
  return jwt.verify(token, secret);
}


