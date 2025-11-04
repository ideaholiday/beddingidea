import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { setAuth } from '../lib/auth';
import { apiFetch } from '../lib/api';
import { useToast } from '../components/Toast';
import Alert from '../components/Alert';
import Layout from '../components/Layout';
import Logo from '../components/Logo';
import Link from 'next/link';

const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export default function Register() {
  const router = useRouter();
  const { notify } = useToast();
  const [email, setEmail] = useState('partner@example.com');
  const [password, setPassword] = useState('Passw0rd!');
  const [role, setRole] = useState('partner');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch CSRF token on mount
  useEffect(() => {
    fetch(`${BASE}/api/auth/csrf`, { credentials: 'include' }).catch(() => {
      // Ignore errors, CSRF cookie will be set on first request
    });
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, role })
      });
      // Cookies are set by backend via response headers, just store user info
      setAuth(null, data.user, null);
      notify('Account created');
      
      // Use hard redirect - cookies are already set by backend response
      const r = data.user?.role;
      if (r === 'admin') {
        window.location.href = '/admin';
      } else if (r === 'partner') {
        window.location.href = '/partner';
      } else if (r === 'agent') {
        window.location.href = '/agent';
      } else {
        window.location.href = '/';
      }
    } catch (err) {
      const msg = err.message || 'Failed to connect to server. Is the backend running on http://localhost:4000?';
      setError(msg);
      notify(msg, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <main className="flex items-center justify-center min-h-[60vh]">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center">
            <Logo size={48} />
            <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">Create account</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Join Idea Holiday platform</p>
          </div>
          <form onSubmit={onSubmit} className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                <input
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="partner@example.com"
                  type="email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                <input
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                <select
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  value={role}
                  onChange={e => setRole(e.target.value)}
                >
                  <option value="partner">Partner</option>
                  <option value="agent">Agent</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {error && <Alert message={error} />}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-600 text-white py-2.5 rounded-md font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating...' : 'Create account'}
              </button>
            </div>
            <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
              Already have an account? <Link href="/login" className="text-brand-600 hover:text-brand-700 font-medium">Sign in</Link>
            </p>
          </form>
        </div>
      </main>
    </Layout>
  );
}


