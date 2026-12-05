'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './theme-toggle';

const links = [
  { label: 'Work', href: '/work' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' }
];

export default function Header() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between gap-4">
      <Link href="/" className="font-semibold tracking-tight whitespace-nowrap">
        Arvind Kasiliya
      </Link>

      <div className="flex items-center gap-5 text-sm">
        {links.map((link) => {
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? 'page' : undefined}
              className={`transition-colors ${
                isActive ? 'text-ink underline underline-offset-4' : 'text-muted hover:text-ink'
              }`}>
              {link.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </div>
    </nav>
  );
}
