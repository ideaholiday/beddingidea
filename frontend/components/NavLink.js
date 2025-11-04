import { useRouter } from 'next/router';

export default function NavLink({ href, children }) {
  const router = useRouter();
  const active = router.pathname === href || router.pathname.startsWith(href + (href.endsWith('/') ? '' : '/'));
  return (
    <a
      href={href}
      className={`hover:text-black dark:hover:text-white ${active ? 'text-black dark:text-white font-medium' : ''}`}
    >
      {children}
    </a>
  );
}


