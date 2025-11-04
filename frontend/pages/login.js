import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { setAuth } from '../lib/auth';
import Link from 'next/link';
import { apiFetch } from '../lib/api';
import { useToast } from '../components/Toast';
import Alert from '../components/Alert';
import Layout from '../components/Layout';
import Logo from '../components/Logo';

const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export default function Login() {
  const router = useRouter();
  const { notify } = useToast();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Passw0rd!');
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
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      // Cookies are set by backend via response headers, just store user info
      setAuth(null, data.user, null);
      notify('Logged in');
      
      // Use hard redirect - cookies are already set by backend response
      const role = data.user?.role;
      if (role === 'admin') {
        window.location.href = '/admin';
      } else if (role === 'partner') {
        window.location.href = '/partner';
      } else if (role === 'agent') {
        window.location.href = '/agent';
      } else {
        window.location.href = '/';
      }
    } catch (err) {
      const msg = err.message || 'Failed to connect to server. Is the backend running on http://localhost:4000?';
      setError(msg);
      notify(msg, 'error');
      setLoading(false);
    }
  }

  return (
    <Layout>
      <main className="flex items-center justify-center min-h-[60vh]">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center">
            <Logo size={48} />
            <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">Welcome back</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Sign in to your account</p>
          </div>
          <form onSubmit={onSubmit} className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                <input
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@example.com"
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
              {error && <Alert message={error} />}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-600 text-white py-2.5 rounded-md font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
            <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
              New here? <Link href="/register" className="text-brand-600 hover:text-brand-700 font-medium">Create an account</Link>
            </p>
          </form>
        </div>
      </main>
    </Layout>
  );
}


