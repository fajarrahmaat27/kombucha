'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

/* Decorative wavy scribble */
const Wavy = ({ className }: { className?: string }) => (
  <svg aria-hidden className={className} viewBox="0 0 60 30" fill="none"
    stroke="currentColor" strokeWidth="4" strokeLinecap="round">
    <path d="M2 10 C12 2 18 18 28 10 C38 2 44 18 54 10" />
    <path d="M2 22 C12 14 18 30 28 22 C38 14 44 30 54 22" />
  </svg>
);

export default function NeoHero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[var(--pink-2)]"
      style={{
        borderBottom: '6px solid var(--near-black)',
        /* Pas satu viewport penuh dikurangi tinggi nav (~52px) */
        minHeight: 'calc(100vh - 52px)',
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      {/* ── Decorative scribbles ── */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute left-3 top-1/3 text-[var(--near-black)] opacity-25 sm:left-6"
      >
        <Wavy className="h-16 w-16" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute right-3 bottom-1/3 rotate-180 text-[var(--near-black)] opacity-20 sm:right-6"
      >
        <Wavy className="h-14 w-14" />
      </motion.div>

      {/* ── RAW & LIVE badge ── */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: -12 }}
        transition={{ type: 'spring', bounce: 0.5, delay: 0.5 }}
        className="absolute left-4 bottom-6 z-30 sm:left-8 sm:bottom-8"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[var(--near-black)] bg-[var(--peach-coral)] shadow-[4px_4px_0_var(--near-black)] sm:h-24 sm:w-24">
          <span className="font-label text-center text-[0.45rem] font-black uppercase leading-tight tracking-wide text-[var(--near-black)] sm:text-[0.5rem]">
            RAW<br />&amp;<br />LIVE
          </span>
        </div>
      </motion.div>

      {/* ── Main content: Left text + Right bottles ── */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-8
                      sm:flex-row sm:items-center sm:gap-8 sm:py-0 lg:px-12">

        {/* ── LEFT: Text block ── */}
        <div className="z-10 flex-1 text-center sm:text-left">
          {/* Subtitle pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="label-pill border-[var(--near-black)] bg-[var(--near-black)] text-[var(--lime)]">
              Naturally Fermented
            </span>
          </motion.div>

          {/* Hero headline */}
          <motion.h1
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 0.9, delay: 0.15 }}
            className="font-display mt-4 text-[3.8rem] leading-[0.88] tracking-tight
                       text-[var(--near-black)]
                       sm:text-[5rem] md:text-[6.5rem] lg:text-[7.5rem]"
            style={{ textShadow: '4px 4px 0 rgba(255,255,255,0.25)' }}
          >
            POP THE<br />
            <span className="text-[var(--yellow)]"
              style={{ WebkitTextStroke: '1px var(--near-black)' }}>
              KOM&shy;BUCHA
            </span><br />
            LOUDER.
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-5 inline-block max-w-xs border-4 border-[var(--near-black)]
                       bg-[var(--yellow)] px-4 py-2 text-sm font-black uppercase
                       tracking-wide text-[var(--near-black)] -rotate-1
                       sm:mt-6 sm:text-base"
          >
            Fermentasi berani dari teh pilihan.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-7 flex flex-wrap justify-center gap-4 sm:justify-start"
          >
            <a
              href="#rasa"
              id="cta-lihat-rasa"
              className="rounded-full border-4 border-[var(--near-black)] bg-[var(--lime)]
                         px-7 py-3 font-label text-xs font-bold uppercase tracking-widest
                         text-[var(--near-black)] shadow-[4px_4px_0_var(--near-black)]
                         transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--near-black)]"
            >
              Lihat Rasa
            </a>
            <a
              href="#pesan"
              id="cta-pesan-hero"
              className="rounded-full border-4 border-[var(--near-black)] bg-white
                         px-7 py-3 font-label text-xs font-bold uppercase tracking-widest
                         text-[var(--near-black)] shadow-[4px_4px_0_var(--near-black)]
                         transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--near-black)]"
            >
              Pesan Sekarang
            </a>
          </motion.div>
        </div>

        {/* ── RIGHT: 4 Bottles + starburst ── */}
        <div className="relative mt-8 flex w-full flex-shrink-0 items-end justify-center
                        sm:mt-0 sm:w-auto sm:flex-1"
          style={{ height: 'clamp(340px, 60vh, 580px)' }}
        >
          {/* Starburst */}
          <motion.svg
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 1.3 }}
            aria-hidden
            viewBox="0 0 500 500"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: 'clamp(280px, 48vh, 500px)', height: 'clamp(280px, 48vh, 500px)' }}
          >
            <path
              fill="var(--peach-coral)"
              stroke="var(--near-black)"
              strokeWidth="10"
              strokeLinejoin="round"
              d="M250 20 L275 165 L415 90 L315 200 L490 250 L315 300 L415 410 L275 335 L250 480 L225 335 L85 410 L185 300 L10 250 L185 200 L85 90 L225 165 Z"
            />
          </motion.svg>

          {/* Bottle 1 — Original Black Tea (Far Left) */}
          <motion.div
            initial={{ y: 100, opacity: 0, rotate: -22 }}
            animate={{ y: 0, opacity: 1, rotate: -11 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 1.1, delay: 0.1 }}
            className="absolute z-20"
            style={{
              left: '-2%',
              bottom: '4%',
              width: '34%',
              height: '74%',
            }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ position: 'relative', width: '100%', height: '100%' }}
            >
              <Image
                src="/images/Orange_kombucha_bottle_on_white_202608051156-removebg-preview.png"
                alt="bu.bucha Original Black Tea"
                fill
                sizes="(max-width:640px) 120px, 200px"
                className="object-contain"
                style={{ filter: 'drop-shadow(10px 10px 0 rgba(0,0,0,0.7))' }}
                priority
              />
            </motion.div>
          </motion.div>

          {/* Bottle 2 — Green Tea (Center Left) */}
          <motion.div
            initial={{ y: 110, opacity: 0, rotate: -12 }}
            animate={{ y: 0, opacity: 1, rotate: -4 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 1.1, delay: 0.18 }}
            className="absolute z-30"
            style={{
              left: '21%',
              bottom: '14%',
              width: '34%',
              height: '74%',
            }}
          >
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              style={{ position: 'relative', width: '100%', height: '100%' }}
            >
              <div className="relative h-full w-full" style={{ transform: 'scale(0.92)' }}>
                <Image
                  src="/images/greentea.png"
                  alt="bu.bucha Green Tea"
                  fill
                  sizes="(max-width:640px) 120px, 200px"
                  className="object-contain"
                  style={{ filter: 'drop-shadow(10px 10px 0 rgba(0,0,0,0.7))' }}
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottle 3 — Coffee (Center Right) */}
          <motion.div
            initial={{ y: 110, opacity: 0, rotate: 12 }}
            animate={{ y: 0, opacity: 1, rotate: 4 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 1.1, delay: 0.24 }}
            className="absolute z-30"
            style={{
              right: '21%',
              bottom: '14%',
              width: '34%',
              height: '74%',
            }}
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              style={{ position: 'relative', width: '100%', height: '100%' }}
            >
              <div className="relative h-full w-full" style={{ transform: 'scale(0.91)' }}>
                <Image
                  src="/images/coffe.png"
                  alt="bu.bucha Coffee Black Tea"
                  fill
                  sizes="(max-width:640px) 120px, 200px"
                  className="object-contain"
                  style={{ filter: 'drop-shadow(10px 10px 0 rgba(0,0,0,0.7))' }}
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottle 4 — Butterfly Pea (Far Right) */}
          <motion.div
            initial={{ y: 100, opacity: 0, rotate: 22 }}
            animate={{ y: 0, opacity: 1, rotate: 11 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 1.1, delay: 0.3 }}
            className="absolute z-20"
            style={{
              right: '-2%',
              bottom: '4%',
              width: '34%',
              height: '74%',
            }}
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4.7, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
              style={{ position: 'relative', width: '100%', height: '100%' }}
            >
              <div className="relative h-full w-full" style={{ transform: 'scale(1.07)' }}>
                <Image
                  src="/images/Purple_kombucha_bottle_on_white_202608051201-removebg-preview.png"
                  alt="bu.bucha Butterfly Pea"
                  fill
                  sizes="(max-width:640px) 120px, 200px"
                  className="object-contain"
                  style={{ filter: 'drop-shadow(10px 10px 0 rgba(0,0,0,0.7))' }}
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Floating ingredient emojis */}
          <motion.span
            animate={{ y: [0, -10, 0], rotate: [0, 18, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-[2%] top-[14%] z-10 select-none text-3xl sm:text-5xl"
          >🍋</motion.span>

          <motion.span
            animate={{ y: [0, -14, 0], rotate: [0, -22, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute right-[2%] top-[12%] z-10 select-none text-3xl sm:text-5xl"
          >🫐</motion.span>

          <motion.span
            animate={{ y: [0, -8, 0], rotate: [0, 14, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            className="absolute left-[34%] top-[4%] z-10 select-none text-3xl sm:text-4xl"
          >🍵</motion.span>

          <motion.span
            animate={{ y: [0, -10, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
            className="absolute right-[32%] top-[4%] z-10 select-none text-3xl sm:text-4xl"
          >☕</motion.span>

          <motion.span
            animate={{ y: [0, -12, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute left-[46%] bottom-[2%] z-10 select-none text-3xl"
          >🌿</motion.span>
        </div>
      </div>
    </section>
  );
}
