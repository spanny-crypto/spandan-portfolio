'use client';

import { useState } from 'react';

const links = [
  { href: '/#janus', label: 'Janus' },
  { href: '/#work', label: 'Projects' },
  { href: '/#recognition', label: 'Recognition' },
  { href: '/#journey', label: 'Journey' },
  { href: '/founder/', label: 'Investor profile' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <a
        href="#main"
        className="absolute left-4 top-[-100px] rounded bg-ink px-4 py-2 text-paper focus:top-3"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between">
        <a href="/" className="display text-xl font-semibold no-underline">
          Spandan Parakh
        </a>

        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="label text-muted no-underline hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="label flex min-h-[44px] items-center rounded-full border-2 border-ink px-4 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="wrap border-t border-line bg-paper pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="display block py-3 text-2xl no-underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
