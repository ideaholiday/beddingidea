import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('ih_theme');
    const isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('ih_theme', next ? 'dark' : 'light');
  }

  return (
    <button onClick={toggle} className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md ring-1 ring-gray-200 bg-white hover:bg-gray-50 dark:bg-gray-900 dark:ring-gray-700 dark:hover:bg-gray-800">
      {dark ? (
        <span className="text-amber-400">☾</span>
      ) : (
        <span className="text-blue-600">☼</span>
      )}
      <span className="hidden md:inline">{dark ? 'Dark' : 'Light'}</span>
    </button>
  );
}


