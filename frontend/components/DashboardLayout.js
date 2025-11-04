import Layout from './Layout';
import NavLink from './NavLink';
import Breadcrumbs from './Breadcrumbs';
import { useEffect, useState } from 'react';

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const c = localStorage.getItem('ih_sidebar_collapsed');
    setCollapsed(c === '1');
  }, []);
  function toggle() {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem('ih_sidebar_collapsed', next ? '1' : '0');
  }
  return (
    <Layout>
      <div className={`mx-auto max-w-7xl px-6 py-6 grid gap-6 ${collapsed ? 'md:grid-cols-[56px_1fr]' : 'md:grid-cols-[240px_1fr]'}`}>
        <aside className="hidden md:block rounded-lg border border-gray-100 bg-white dark:bg-gray-900 dark:border-gray-800 p-2 text-sm">
          <button onClick={toggle} className="w-full mb-2 rounded-md text-xs px-2 py-1 ring-1 ring-gray-200 dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">{collapsed ? '▶' : '◀'} Menu</button>
          <nav className={`grid gap-2 text-gray-700 dark:text-gray-300 ${collapsed ? 'text-center' : ''}`}>
            <NavLink href="/admin">{collapsed ? 'A' : 'Admin Dashboard'}</NavLink>
            <NavLink href="/partners">{collapsed ? 'P' : 'Partners'}</NavLink>
            <NavLink href="/properties">{collapsed ? 'Pr' : 'Properties'}</NavLink>
            <NavLink href="/room-types">{collapsed ? 'R' : 'Room Types'}</NavLink>
            <NavLink href="/pms/bookings">{collapsed ? 'B' : 'Bookings'}</NavLink>
            <NavLink href="/partners/settlements">{collapsed ? 'S' : 'Settlements'}</NavLink>
          </nav>
        </aside>
        <section>
          <Breadcrumbs />
          {children}
        </section>
      </div>
    </Layout>
  );
}


