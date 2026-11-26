'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const reasons = [
  { title: 'Racikan asli',           desc: 'Setiap batch diracik langsung oleh Bu. — bukan mesin.' },
  { title: 'SCOBY lokal pilihan',    desc: 'Kultur SCOBY kami sudah terbukti lebih dari 2 tahun.' },
  { title: 'Tanpa rasa buatan',      desc: 'Semua rasa murni dari bahan asli, bukan perisa.' },
  { title: 'Probiotik tetap aktif',  desc: 'Dikemas raw & dingin — tidak pernah dipasteurisasi.' },
];

export default function WhyChoose() {
  return (
    <section
      id="kenapa"
      className="bg-[var(--cream-gold)] py-20 px-6"
      style={{ borderBottom: '6px solid var(--near-black)' }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">

          {/* Left — Image with scribble frame */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-8 border-[var(--near-black)] shadow-[12px_12px_0_var(--near-black)]">
              <Image
                src="/images/FullProduct.jpeg"
                alt="bu.bucha — empat varian kombucha: Original, Bunga Telang, Green Tea, dan Coffee dengan bahan segar"
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover object-center"
              />
              {/* Overlay label */}
              <div className="absolute bottom-4 left-4 rounded-full border-4 border-[var(--near-black)] bg-[var(--yellow)] px-5 py-2 font-label text-xs font-bold uppercase tracking-widest text-[var(--near-black)] shadow-[3px_3px_0_var(--near-black)]">
                Homemade since 2022
              </div>
            </div>

            {/* Decorative sticker */}
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[var(--near-black)] bg-[var(--burnt-amber)] text-3xl shadow-[4px_4px_0_var(--near-black)]"
            >
              🏆
            </motion.div>
          </motion.div>

          {/* Right — Reasons list */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="label-pill border-[var(--magenta)] text-[var(--magenta)]">
              Kenapa bu.bucha
            </span>
            <h2 className="font-display mt-5 text-5xl leading-none text-[var(--near-black)] md:text-6xl">
              Why choose<br />bu.bucha?
            </h2>

            <ul className="mt-10 space-y-5">
              {reasons.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 border-[var(--near-black)] bg-[var(--tropical-teal)] font-label text-xs font-bold text-[var(--near-black)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-label text-sm font-bold uppercase tracking-wide text-[var(--near-black)]">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--near-black)]/60">{r.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
