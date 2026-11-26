'use client';
import { motion } from 'framer-motion';

export default function CtaSection() {
  return (
    <section id="pesan" className="bg-[var(--off-white)] py-20 px-6">
      <div className="mx-auto max-w-6xl">

        {/* Big CTA card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border-8 border-[var(--near-black)] bg-[var(--burnt-amber)] px-8 py-16 text-center shadow-[12px_12px_0_var(--near-black)]"
        >
          {/* Background starburst */}
          <svg
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 opacity-10 animate-spin-slow"
            viewBox="0 0 500 500"
          >
            <path
              fill="white"
              d="M250 20 L275 165 L415 90 L315 200 L490 250 L315 300 L415 410 L275 335 L250 480 L225 335 L85 410 L185 300 L10 250 L185 200 L85 90 L225 165 Z"
            />
          </svg>

          <div className="relative z-10">
            <motion.h2
              initial={{ y: -40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="font-display text-5xl leading-none text-white md:text-7xl"
              style={{ textShadow: '4px 4px 0 rgba(0,0,0,0.3)' }}
            >
              Ready to crack<br />
              <span className="text-[var(--yellow)]">open the loud one?</span>
            </motion.h2>

            <p className="mx-auto mt-5 max-w-md text-base text-white/70">
              Botol 250 ml, dikirim dingin, langsung dari batch terbaru.
              Pesan via DM Instagram @bu.bucha.id — respon cepat.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <a
                id="cta-instagram"
                href="https://www.instagram.com/bu.bucha.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-4 border-[var(--near-black)] bg-[var(--near-black)] px-10 py-4 font-label text-sm font-bold uppercase tracking-widest text-[var(--lime)] shadow-[5px_5px_0_rgba(0,0,0,0.4)] transition-all hover:-translate-y-1"
              >
                📸 Pesan via Instagram
              </a>
              <a
                href="#rasa"
                className="rounded-full border-4 border-[var(--near-black)] bg-white px-10 py-4 font-label text-sm font-bold uppercase tracking-widest text-[var(--near-black)] shadow-[5px_5px_0_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1"
              >
                Lihat Semua Rasa
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
