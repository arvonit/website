'use client';

import { useSyncExternalStore } from 'react';

type Theme = 'system' | 'light' | 'dark';

const themes: Theme[] = ['system', 'light', 'dark'];

// Feather-style outline icons, drawn like the external link arrow
const icons: Record<Theme, React.ReactNode> = {
  system: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  light: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  dark: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
};

function subscribe(onChange: () => void) {
  // storage keeps other tabs in sync; themechange covers this tab
  window.addEventListener('storage', onChange);
  window.addEventListener('themechange', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('themechange', onChange);
  };
}

function getTheme(): Theme {
  const stored = localStorage.getItem('theme');
  return stored === 'light' || stored === 'dark' ? stored : 'system';
}

export default function ThemeToggle() {
  // The server can't see localStorage, so it renders the system icon until the page loads
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'system' as const);
  const next = themes[(themes.indexOf(theme) + 1) % themes.length];

  function changeTheme() {
    if (next === 'system') {
      localStorage.removeItem('theme');
      delete document.documentElement.dataset.theme;
    } else {
      localStorage.setItem('theme', next);
      document.documentElement.dataset.theme = next;
    }
    window.dispatchEvent(new Event('themechange'));
  }

  return (
    <button
      type="button"
      onClick={changeTheme}
      aria-label={`Theme: ${theme}. Switch to ${next}`}
      title={`Theme: ${theme}`}
      className="cursor-pointer text-muted transition-colors hover:text-ink">
      <svg
        className="size-4 fill-none stroke-current stroke-2"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        {icons[theme]}
      </svg>
    </button>
  );
}
