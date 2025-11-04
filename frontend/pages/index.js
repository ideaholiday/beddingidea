import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-gray-100 dark:bg-gray-900/70 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <a className="flex items-center gap-2" href="/"><Logo size={32} /></a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
            <a className="hover:text-gray-900 dark:hover:text-white" href="/agent/search">Agent</a>
            <a className="hover:text-gray-900 dark:hover:text-white" href="/partner">Partner</a>
            <a className="hover:text-gray-900 dark:hover:text-white" href="/admin">Admin</a>
            <ThemeToggle />
            <a className="inline-flex items-center px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-700" href="/login">Login</a>
          </nav>
          <a className="md:hidden inline-flex items-center px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-700" href="/login">Login</a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-6 pt-16 pb-12 md:pt-28 md:pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-medium ring-1 ring-brand-100">India-first B2B + Partner OS</div>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">Run hotels smarter with one platform</h1>
            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">Partner Dashboard, PMS, B2B Agent booking, real-time analytics, and settlements — engineered for scale with a clean, modern UI.</p>
            <div className="mt-6 flex items-center gap-3">
              <a href="/register" className="inline-flex items-center px-5 py-2.5 rounded-md bg-brand-600 text-white font-medium shadow-sm hover:bg-brand-700">Get Started</a>
              <a href="/login" className="inline-flex items-center px-5 py-2.5 rounded-md bg-white text-gray-900 font-medium ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-gray-900 dark:text-white dark:ring-gray-700 dark:hover:bg-gray-800">Login</a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500"/>Live settlements</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-blue-500"/>Real-time analytics</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-500"/>Multi-role access</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 bg-gradient-to-tr from-brand-100 via-white to-brand-50 rounded-2xl blur-2xl"/>
            <div className="rounded-xl border border-gray-100 shadow-sm bg-white p-4 dark:bg-gray-900 dark:border-gray-800">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                  <div className="text-xs text-gray-500 dark:text-gray-400">Occupancy</div>
                  <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">82%</div>
                </div>
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                  <div className="text-xs text-gray-500 dark:text-gray-400">ADR</div>
                  <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">₹3,450</div>
                </div>
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                  <div className="text-xs text-gray-500 dark:text-gray-400">RevPAR</div>
                  <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">₹2,829</div>
                </div>
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                  <div className="text-xs text-gray-500 dark:text-gray-400">Bookings</div>
                  <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">1,254</div>
                </div>
              </div>
              <div className="mt-4 rounded-lg h-28 bg-gradient-to-r from-brand-200 via-brand-300 to-rose-200"/>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 grid md:grid-cols-3 gap-6">
          <Feature title="Partner OS" desc="Manage properties, rates, inventory, and settlements in one place."/>
          <Feature title="PMS" desc="Fast check-in/out, room allocation, and unified bookings."/>
          <Feature title="B2B Agents" desc="Instant search and book with commission-ready workflows."/>
        </section>
      </main>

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

function Feature({ title, desc }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="h-9 w-9 rounded-md bg-red-600 text-white flex items-center justify-center font-bold">★</div>
      <h3 className="mt-3 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-gray-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}


