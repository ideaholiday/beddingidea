export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /.+@.+\..+/.test(email);
}

export function validatePassword(password) {
  if (typeof password !== 'string') return { ok: false, reason: 'Password required' };
  if (password.length < 8) return { ok: false, reason: 'Password must be at least 8 characters' };
  if (!/[A-Za-z]/.test(password)) return { ok: false, reason: 'Password must contain a letter' };
  if (!/[0-9]/.test(password)) return { ok: false, reason: 'Password must contain a number' };
  return { ok: true };
}


