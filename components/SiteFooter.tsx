'use client';
import Image from 'next/image';

const footerLinks = [
  { label: 'Rasa', href: '#rasa' },
  { label: 'Kisah', href: '#kisah' },
  { label: 'Manfaat', href: '#manfaat' },
  { label: 'Pesan', href: '#pesan' },
];

const bottles = [
  { src: '/images/Orange_kombucha_bottle_on_white_202608051156-removebg-preview.png', scale: 1 },
  { src: '/images/Purple_kombucha_bottle_on_white_202608051201-removebg-preview.png', scale: 1.07 },
  { src: '/images/greentea.png', scale: 0.88 },
  { src: '/images/coffe.png', scale: 0.87 },
  { src: '/images/Orange_kombucha_bottle_on_white_202608051156-removebg-preview.png', scale: 1 },
  { src: '/images/Purple_kombucha_bottle_on_white_202608051201-removebg-preview.png', scale: 1.07 },
  { src: '/images/greentea.png', scale: 0.88 },
  { src: '/images/coffe.png', scale: 0.87 },
];

export default function SiteFooter() {
  return (
    <footer className="border-t-8 border-[var(--near-black)] bg-[var(--near-black)]">

      {/* Hero footer tagline */}
      <div className="border-b-4 border-white/10 px-6 py-16 text-center">
        <p className="font-label text-xs font-bold uppercase tracking-[0.4em] text-white/40">
          bu.bucha
        </p>
        <h2
          className="font-display text-7xl leading-none text-[var(--peach-coral)] sm:text-9xl"
          style={{ textShadow: '6px 6px 0 var(--electric-indigo)' }}
        >
          FULL OF<br />CULTURE.
        </h2>
      </div>

      {/* Bottle parade */}
      <div className="flex items-end justify-center gap-3 overflow-hidden border-b-4 border-white/10 px-4 py-6 sm:gap-6">
        {bottles.map((b, i) => (
          <div
            key={i}
            className="relative h-24 w-12 flex-shrink-0 sm:h-32 sm:w-16 opacity-60 hover:opacity-100 transition-opacity"
            style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 6}deg) scale(${b.scale})` }}
          >
            <Image
              src={b.src}
              alt=""
              fill
              sizes="64px"
              className="object-contain"
            />
          </div>
        ))}
      </div>

      {/* Bottom nav + copyright */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row">
        <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer navigasi">
          {footerLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-label text-[0.6rem] font-bold uppercase tracking-widest text-white/40 transition-colors hover:text-[var(--lime)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <p className="font-label text-[0.6rem] uppercase tracking-widest text-white/30">
          © {new Date().getFullYear()} bu.bucha · Naturally fermented · Made in Indonesia
        </p>
      </div>
    </footer>
  );
}
