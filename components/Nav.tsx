'use client';
import { useState } from 'react';

const links = [
  { href: '#rasa',   label: 'Fresh Flavor' },
  { href: '#kisah',  label: 'Variety Waves' },
  { href: '#manfaat',label: 'Cold Crafted' },
  { href: '#pesan',  label: 'Organic Teas' },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-40 border-b-4 border-[var(--near-black)] bg-[var(--cream-gold)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 gap-4">

        {/* Left — nav links */}
        <nav className="hidden items-center gap-8 sm:flex" aria-label="Navigasi utama">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-label text-[0.6rem] font-bold uppercase tracking-widest text-[var(--near-black)] transition-opacity hover:opacity-60"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Center — Logo */}
        <a
          href="/"
          aria-label="bu.bucha home"
          className="font-display text-3xl tracking-tight text-[var(--near-black)] sm:absolute sm:left-1/2 sm:-translate-x-1/2"
        >
          bu.bucha
        </a>

        {/* Right — icons + CTA */}
        <div className="flex items-center gap-3 ml-auto sm:ml-0">
          {/* Search icon */}
          <button
            aria-label="Cari"
            className="hidden h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--near-black)] sm:flex transition-transform hover:scale-110"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>

          {/* Cart icon */}
          <button
            aria-label="Keranjang"
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--near-black)] transition-transform hover:scale-110"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 6h15l-1.5 9h-12z" />
              <path d="M6 6l-1-3H2" />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
          </button>

          {/* CTA */}
          <a
            href="#pesan"
            className="rounded-full border-2 border-[var(--near-black)] bg-[var(--electric-indigo)] px-5 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-white transition-transform hover:scale-105"
          >
            Beli Online
          </a>

          {/* Hamburger mobile */}
          <button
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 sm:hidden"
          >
            <span className="block h-0.5 w-5 bg-[var(--near-black)]" />
            <span className="block h-0.5 w-5 bg-[var(--near-black)]" />
            <span className="block h-0.5 w-5 bg-[var(--near-black)]" />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="border-t-2 border-[var(--near-black)] bg-[var(--cream-gold)] px-6 py-4 sm:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 font-label text-xs font-bold uppercase tracking-widest text-[var(--near-black)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
