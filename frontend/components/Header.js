import { useRouter } from 'next/router';
import { clearAuth, getUser } from '../lib/auth';
import { apiFetch } from '../lib/api';
import { useEffect, useState } from 'react';

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  useEffect(() => {
    setUser(getUser());
  }, []);
  async function logout() {
    try { await apiFetch('/api/auth/logout', { method: 'POST' }); } catch {}
    clearAuth();
    router.push('/login');
  }
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 24px', borderBottom: '1px solid #eee' }}>
      <div style={{ fontWeight: 600 }}>Idea Holiday</div>
      <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {user ? <span style={{ color: '#666' }}>{user.email} ({user.role})</span> : null}
        {user ? <button onClick={logout}>Logout</button> : null}
      </nav>
    </header>
  );
}


