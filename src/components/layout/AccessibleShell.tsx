'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import VisuallyHidden from '@/components/a11y/VisuallyHidden';
import SkipLink from '@/components/a11y/SkipLink';

export type NavItem = {
  href: string;
  label: string;
};

export type AccessibleShellProps = {
  brand?: React.ReactNode;
  navItems?: NavItem[];
  children: React.ReactNode;
  footer?: React.ReactNode;
};

/**
 * Responsive, accessible app shell with header, primary navigation, main, and footer.
 * - Landmarks: header (banner), nav (navigation), main, footer (contentinfo)
 * - Keyboard: focus management, Escape closes mobile menu, no traps
 * - Touch: targets >= 48px
 */
export function AccessibleShell({ brand, navItems = [], children, footer }: AccessibleShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navId = React.useId();
  const navRef = React.useRef<HTMLDivElement>(null);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Close menu on route change
  React.useEffect(() => {
    setMenuOpen(false);
    // Move focus to main content on route changes for SR and keyboard users
    const main = document.getElementById('main-content');
    if (main) {
      const prev = main.getAttribute('tabindex');
      main.setAttribute('tabindex', '-1');
      main.focus();
      setTimeout(() => {
        if (prev === null) main.removeAttribute('tabindex');
        else main.setAttribute('tabindex', prev);
      }, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased dark:bg-black dark:text-neutral-100">
      <SkipLink />
      <header role="banner" className="border-b border-neutral-200 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-black/60">
        <div className="container flex items-center justify-between gap-4 py-3 md:py-4">
          <div className="flex items-center gap-2 min-h-[48px]">
            <Link href="/" className="inline-flex items-center gap-2 min-h-[48px] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2">
              <span aria-hidden className="inline-block h-6 w-6 rounded bg-hc-primary text-white" />
              <span className="text-lg font-semibold leading-none">{brand ?? 'App'}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium shadow-sm min-h-[48px] min-w-[48px] hover:bg-neutral-50 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800"
              aria-label="Open primary navigation"
              aria-controls={navId}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setMenuOpen((o) => !o);
                }
              }}
            >
              <svg aria-hidden className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              <VisuallyHidden>Menu</VisuallyHidden>
            </button>
          </div>
        </div>

        <div
          ref={navRef}
          id={navId}
          role="navigation"
          aria-label="Primary"
          className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black md:border-t-0 md:bg-transparent md:dark:bg-transparent"
        >
          <div className="container md:flex md:items-center md:justify-between">
            <ul
              className={[
                'flex flex-col gap-1 py-2 md:flex-row md:items-center md:gap-4 md:py-0',
                menuOpen ? 'block' : 'hidden md:flex',
              ].join(' ')}
              hidden={!menuOpen && typeof window !== 'undefined' ? undefined : undefined}
            >
              {navItems.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <li key={item.href} className="">
                    <Link
                      href={item.href}
                      className={[
                        'inline-flex items-center rounded-md px-3 py-2 text-sm min-h-[48px] min-w-[48px] hover:bg-neutral-100 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-neutral-900',
                        isCurrent ? 'font-semibold underline underline-offset-4' : '',
                      ].join(' ')}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </header>

      <main id="main-content" role="main" className="container min-h-[60vh] py-6 focus:outline-none">
        {children}
      </main>

      <footer role="contentinfo" className="mt-10 border-t border-neutral-200 py-6 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
        <div className="container flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Accessible App</p>
          <nav aria-label="Footer" className="flex gap-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default AccessibleShell;
