import { useRouter } from 'next/router';

const LABELS = {
  admin: 'Admin',
  partners: 'Partners',
  properties: 'Properties',
  'room-types': 'Room Types',
  pms: 'PMS',
  bookings: 'Bookings',
  partner: 'Partner',
  agent: 'Agent',
  settlements: 'Settlements',
  analytics: 'Analytics',
  new: 'New'
};

export default function Breadcrumbs() {
  const router = useRouter();
  const parts = router.pathname.split('/').filter(Boolean);
  if (parts.length === 0) return null;
  const crumbs = [];
  let path = '';
  for (const p of parts) {
    path += '/' + p;
    const label = LABELS[p] || capitalize(p);
    crumbs.push({ href: path, label });
  }
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500 dark:text-gray-400 mb-4">
      {crumbs.map((c, i) => (
        <span key={c.href}>
          {i > 0 && <span className="mx-2">/</span>}
          <a href={c.href} className="hover:text-gray-700 dark:hover:text-gray-300">{c.label}</a>
        </span>
      ))}
    </nav>
  );
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1).replaceAll('-', ' ');
}


