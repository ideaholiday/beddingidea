export function setAuth(token, user, refreshToken) {
  if (typeof window === 'undefined') return;
  // Do not persist access token in localStorage when using HttpOnly cookies
  localStorage.setItem('ih_user', JSON.stringify(user));
  if (refreshToken) localStorage.setItem('ih_refresh', refreshToken);
  // also set light cookies for middleware checks (not for security)
  document.cookie = `ih_token=1; path=/`;
  if (user?.role) document.cookie = `ih_role=${user.role}; path=/`;
}

function readCookie(name) {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

export function getToken() {
  // Check for ih_token cookie (lightweight marker) since access_token is HttpOnly
  if (typeof window === 'undefined') return null;
  return readCookie('ih_token') || localStorage.getItem('ih_token');
}

export function getUser() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('ih_user');
  return raw ? JSON.parse(raw) : null;
}

export function clearAuth() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('ih_user');
  localStorage.removeItem('ih_refresh');
  document.cookie = 'ih_token=; Max-Age=0; path=/';
  document.cookie = 'ih_role=; Max-Age=0; path=/';
}

export function getRefreshToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ih_refresh');
}


