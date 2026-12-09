import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function getTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = localStorage.getItem('theme') as Theme | null;
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.classList.toggle('light', theme === 'light');
  localStorage.setItem('theme', theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(getTheme());
  }, []);

  const isDark = theme === 'dark';

  const toggle = () => {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  };

  return (
    <div className="grid grid-cols-[14px_28px_14px] items-center gap-x-2">
      <span
        className={`flex h-3.5 w-3.5 items-center justify-center text-[11px] leading-none grayscale transition-opacity ${
          !isDark ? 'opacity-100' : 'opacity-40'
        }`}
        aria-hidden="true"
      >
        ☀️
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
        onClick={toggle}
        className={`flex h-4 w-7 items-center rounded-full border border-line px-0.5 transition-colors duration-200 ${
          isDark ? 'bg-foreground/15' : 'bg-card'
        }`}
      >
        <span
          className={`block h-3 w-3 shrink-0 rounded-full bg-foreground transition-transform duration-200 ease-in-out ${
            isDark ? 'translate-x-[10px]' : 'translate-x-0'
          }`}
        />
      </button>

      <span
        className={`flex h-3.5 w-3.5 items-center justify-center text-[11px] leading-none grayscale transition-opacity ${
          isDark ? 'opacity-100' : 'opacity-40'
        }`}
        aria-hidden="true"
      >
        🌙
      </span>
    </div>
  );
}
