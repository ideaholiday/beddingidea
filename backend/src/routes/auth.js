import { Router } from 'express';
import bcrypt from 'bcrypt';
import { signToken, signRefreshToken, verifyRefreshToken } from '../middleware/auth.js';
import { findUserByEmail, createUser } from '../repositories/users.js';
import { isValidEmail, validatePassword } from '../utils/validation.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'invalid email' });
  const user = await findUserByEmail(email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = signToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id, email: user.email, role: user.role });
  setAuthCookies(res, token, refreshToken, user.role);
  res.json({ user: { id: user.id, email: user.email, role: user.role } });
}));

router.post('/register', asyncHandler(async (req, res) => {
  const { email, password, role = 'partner' } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'invalid email' });
  const pass = validatePassword(password);
  if (!pass.ok) return res.status(400).json({ error: pass.reason });
  const existing = await findUserByEmail(email);
  if (existing) return res.status(409).json({ error: 'Email already in use' });
  const passwordHash = await bcrypt.hash(password, 10);
  const created = await createUser({ email, passwordHash, role });
  const token = signToken({ id: created.id, email: created.email, role: created.role });
  const refreshToken = signRefreshToken({ id: created.id, email: created.email, role: created.role });
  setAuthCookies(res, token, refreshToken, created.role);
  res.status(201).json({ user: created });
}));

router.post('/refresh', async (req, res) => {
  const bodyToken = req.body?.refreshToken;
  const cookieToken = req.cookies?.refresh_token;
  const refreshToken = bodyToken || cookieToken;
  if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });
  try {
    const payload = verifyRefreshToken(refreshToken);
    const token = signToken({ id: payload.id, email: payload.email, role: payload.role });
    setAccessCookie(res, token);
    return res.json({ ok: true });
  } catch (e) {
    return res.status(401).json({ error: 'invalid refresh token' });
  }
});

router.post('/logout', (req, res) => {
  clearAuthCookies(res);
  res.json({ ok: true });
});

// Optional endpoint to explicitly refresh CSRF cookie and return it
router.get('/csrf', (req, res) => {
  const token = req.cookies?.csrf_token || '1';
  res.json({ csrfToken: token });
});

function cookieOptions(httpOnly = true) {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly,
    sameSite: 'lax',
    secure: isProd,
    path: '/'
  };
}

function setAccessCookie(res, token) {
  res.cookie('access_token', token, { ...cookieOptions(true) });
}

function setAuthCookies(res, accessToken, refreshToken, role) {
  setAccessCookie(res, accessToken);
  res.cookie('refresh_token', refreshToken, { ...cookieOptions(true) });
  // lightweight role cookie for middleware; not httpOnly
  res.cookie('ih_role', role, { ...cookieOptions(false) });
  // marker cookie for middleware
  res.cookie('ih_token', '1', { ...cookieOptions(false) });
}

function clearAuthCookies(res) {
  res.clearCookie('access_token', { path: '/' });
  res.clearCookie('refresh_token', { path: '/' });
  res.clearCookie('ih_role', { path: '/' });
  res.clearCookie('ih_token', { path: '/' });
}

export default router;


