import { getToken, getRefreshToken, setAuth, getUser, clearAuth } from './auth';

function readCookie(name) {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  // Add CSRF header for unsafe methods
  const method = (options.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    const csrf = readCookie('csrf_token');
    if (csrf) headers['x-csrf-token'] = csrf;
  }
  let res;
  try {
    res = await fetch(`${BASE}${path}`, { ...options, headers, credentials: 'include' });
  } catch (networkError) {
    throw new Error(`Failed to connect to server. Is the backend running on ${BASE}?`);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Try one-time refresh on 401
    if (res.status === 401) {
      const refreshed = await tryRefresh();
      if (refreshed) {
        const retryHeaders = { ...headers, Authorization: `Bearer ${getToken()}` };
        const retryRes = await fetch(`${BASE}${path}`, { ...options, headers: retryHeaders, credentials: 'include' });
        const retryData = await retryRes.json().catch(() => ({}));
        if (!retryRes.ok) {
          const message = retryData?.error || retryData?.message || 'Request failed';
          const err = new Error(message);
          err.status = retryRes.status;
          throw err;
        }
        return retryData;
      } else {
        clearAuth();
      }
    }
    const message = data?.error || data?.message || 'Request failed';
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function tryRefresh() {
  const refreshToken = getRefreshToken();
  const user = getUser();
  if (!refreshToken || !user) return false;
  const res = await fetch(`${BASE}/api/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
    credentials: 'include'
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.token) return false;
  setAuth(data.token, user, refreshToken);
  return true;
}


