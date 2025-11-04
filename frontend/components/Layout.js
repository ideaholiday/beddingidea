import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import NavLink from './NavLink';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-gray-100 dark:bg-gray-900/70 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <a className="flex items-center gap-2" href="/"><Logo size={28} /></a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
            <NavLink href="/agent/search">Agent</NavLink>
            <NavLink href="/partner">Partner</NavLink>
            <NavLink href="/admin">Admin</NavLink>
            <ThemeToggle />
            <a className="inline-flex items-center px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-700" href="/login">Login</a>
          </nav>
          <a className="md:hidden inline-flex items-center px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-700" href="/login">Login</a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-10 border-t border-gray-100 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Idea Holiday Pvt Ltd</div>
          <div className="flex items-center gap-4">
            <a className="hover:text-gray-700 dark:hover:text-gray-300" href="/login">Login</a>
            <a className="hover:text-gray-700 dark:hover:text-gray-300" href="/register">Register</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


