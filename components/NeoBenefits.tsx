'use client';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/* Custom gut / intestine icon SVG */
const GutIcon = () => (
  <svg
    viewBox="0 0 48 48"
    width="48"
    height="48"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-[var(--electric-indigo)]"
  >
    {/* Organic tube — smooth S-curve intestine path */}
    <path d="M16 4 C16 4 16 10 16 12 Q16 16 22 16 L28 16 Q34 16 34 20 L34 22 Q34 26 28 26 L20 26 Q14 26 14 30 L14 32 Q14 36 20 36 L28 36 Q34 36 34 42 L34 46" strokeWidth="4" opacity="0.15" stroke="currentColor" fill="currentColor" />
    <path d="M16 4 C16 4 16 10 16 12 Q16 16 22 16 L28 16 Q34 16 34 20 L34 22 Q34 26 28 26 L20 26 Q14 26 14 30 L14 32 Q14 36 20 36 L28 36 Q34 36 34 42 L34 46" strokeWidth="2.5" />
    {/* Probiotics particles flowing */}
    <circle cx="20" cy="10" r="1.8" fill="currentColor" opacity="0.7" />
    <circle cx="30" cy="20" r="1.8" fill="currentColor" opacity="0.7" />
    <circle cx="18" cy="30" r="1.8" fill="currentColor" opacity="0.7" />
    <circle cx="30" cy="40" r="1.8" fill="currentColor" opacity="0.7" />
  </svg>
);

interface Benefit {
  icon: ReactNode;
  title: string;
  desc: string;
}

const benefits: Benefit[] = [
  { icon: <span className="text-5xl">🦠</span>, title: 'PROBIOTIK\nHIDUP',    desc: 'Bakteri baik aktif untuk usus sehat.' },
  { icon: <span className="text-5xl">🍃</span>, title: 'LOW SUGAR\nOPTION',   desc: 'Gula terfermentasi, tidak berlebih.' },
  { icon: <GutIcon />,                           title: 'NATURALLY \nFERMENTED', desc: 'Menjaga keseimbangan mikrobiota usus.' },
  { icon: <span className="text-5xl">🧊</span>, title: 'SEGAR\nALAMI',        desc: 'Karbonat alami dari fermentasi kedua.' },
  { icon: <span className="text-5xl">✨</span>, title: 'REFRESHING &\nDELICIOUS', desc: 'Rasa segar, ringan, dan nikmat diminum dingin' },
];

export default function NeoBenefits() {
  return (
    <section
      id="manfaat"
      className="bg-[var(--lavender-mist)] py-20 px-6"
      style={{ borderBottom: '6px solid var(--near-black)' }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-16 text-center"
        >
          <h2
            className="font-display text-5xl leading-none text-[var(--near-black)] md:text-7xl"
          >
            Naturally Fermented
            <br />
            Good for your gut
          </h2>
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-6 right-1/2 translate-x-40 text-5xl select-none md:translate-x-60"
          >
            🍒
          </motion.span>
          <p className="mx-auto mt-5 max-w-xl font-label text-sm font-bold uppercase tracking-wide text-[var(--near-black)]/70">
            Lebih dari sekadar minuman manis. Ini adalah kultur hidup yang bikin pencernaanmu happy.
          </p>
        </motion.div>

        {/* Benefit circles */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring', bounce: 0.55 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="flex aspect-square w-[180px] flex-col items-center justify-center rounded-full border-[6px] border-[var(--near-black)] bg-white p-6 text-center shadow-[8px_8px_0_var(--near-black)] transition-shadow hover:shadow-[12px_12px_0_var(--near-black)] cursor-default"
            >
              {b.icon}
              <h3 className="mt-3 font-label text-xs font-bold uppercase leading-snug whitespace-pre-line text-[var(--near-black)]">
                {b.title}
              </h3>
              <p className="mt-1.5 text-[0.6rem] leading-snug text-[var(--near-black)]/60">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
