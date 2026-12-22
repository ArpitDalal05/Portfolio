'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search } from 'lucide-react';
import { usePortfolioUI } from './PortfolioProviders';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/lab', label: 'Lab' },
  { href: '/contact', label: 'Contact' },
];

export function TopWhisperBar({
  ownerName,
  availabilityLabel,
}: {
  ownerName: string;
  availabilityLabel: string;
}) {
  const pathname = usePathname();
  const { setCmdOpen, setMenuOpen } = usePortfolioUI();
  const [scrolled, setScrolled] = useState(false);
  const [shortcut, setShortcut] = useState('⌘K');

  useEffect(() => {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    setShortcut(isMac ? '⌘K' : 'Ctrl K');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-30 transition-[background-color,border-color] duration-300',
        scrolled ? 'bg-[#0B0D10]/75 backdrop-blur-md border-b border-white/[0.06]' : 'border-b border-transparent',
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0B0D10]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg py-1"
          aria-label={`${ownerName} — Home`}
        >
          <svg width="34" height="20" viewBox="0 0 64 36" fill="none" aria-hidden="true">
            <path
              d="M5 31L16.5 5H21L29.5 31H24.3L22.4 24.8H12.5L10.3 31H5ZM13.9 20.5H21L17.9 10.5H17.6L13.9 20.5Z"
              fill="#F4F5F7"
            />
            <path
              d="M33.5 5H43.5C51.6 5 57 10.1 57 18C57 25.9 51.6 31 43.5 31H33.5V5ZM38.5 9.4V26.6H43.1C48.6 26.6 51.8 23.4 51.8 18C51.8 12.6 48.6 9.4 43.1 9.4H38.5Z"
              fill="#F4F5F7"
            />
            <circle cx="59.5" cy="28.5" r="2.6" fill="#FF5A26" />
          </svg>
          <span className="hidden sm:inline-flex items-center gap-2 border-l border-white/10 pl-3 type-hud-label text-[#A7B0BE]">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            {availabilityLabel}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden md:flex items-center gap-1 mr-2">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 type-hud-label transition-colors duration-150',
                    active ? 'text-white bg-white/10' : 'text-[#A7B0BE] hover:text-white hover:bg-white/[0.06]',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="surface-glass-chip inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs text-[#A7B0BE] hover:text-white transition-[color,background-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline font-mono text-[11px] tracking-wider">{shortcut}</span>
          </button>

          {/* Clean mobile menu trigger (replaces removed bottom MENU dock) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="surface-glass-chip inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F4F5F7] md:hidden active:scale-[0.95] cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </header>
  );
}
