'use client';
import { motion } from 'framer-motion';

const stats = [
  { n: '7–10', unit: 'HARI',    label: 'Fermentasi sabar untuk setiap botol.' },
  { n: '2B+',  unit: 'CFU',     label: 'Koloni probiotik aktif per sajian.' },
];

const features = [
  { title: 'Tanpa pengawet',     icon: '🌿' },
  { title: 'Raw & unpasteurized', icon: '✅' },
  { title: 'Vegan friendly',     icon: '🌱' },
  { title: 'Naturally Fermented',       icon: '🫧' },
];

export default function MoreThanABottle() {
  return (
    <section
      id="kisah"
      className="bg-[var(--soft-peach)] py-20 px-6"
      style={{ borderBottom: '6px solid var(--near-black)' }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-5xl leading-none text-[var(--near-black)] md:text-7xl"
        >
          More than<br />
          <span className="text-[var(--magenta)]">a bottle.</span>
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Stats cards */}
          <div className="flex flex-col gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-center gap-6 rounded-2xl border-4 border-[var(--near-black)] bg-[var(--peach-coral)] p-6 shadow-[6px_6px_0_var(--near-black)]"
              >
                <div>
                  <span className="font-display text-6xl leading-none text-[var(--near-black)]">
                    {s.n}
                  </span>
                  <span className="font-label ml-1 text-xs font-bold uppercase text-[var(--near-black)]/60">
                    {s.unit}
                  </span>
                </div>
                <p className="font-label text-xs font-bold uppercase leading-snug tracking-wide text-[var(--near-black)]/70">
                  {s.label}
                </p>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex gap-4"
            >
              <a
                href="#rasa"
                className="rounded-full border-4 border-[var(--near-black)] bg-[var(--magenta)] px-7 py-3 font-label text-xs font-bold uppercase tracking-widest text-white shadow-[4px_4px_0_var(--near-black)] transition-all hover:-translate-y-1"
              >
                Pilih Rasa
              </a>
              <a
                href="#pesan"
                className="rounded-full border-4 border-[var(--near-black)] bg-transparent px-7 py-3 font-label text-xs font-bold uppercase tracking-widest text-[var(--near-black)] transition-all hover:-translate-y-1"
              >
                Cara Pesan
              </a>
            </motion.div>
          </div>

          {/* Feature list */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border-4 border-[var(--near-black)] bg-[var(--near-black)] p-8 shadow-[8px_8px_0_var(--electric-indigo)]"
          >
            <h3 className="font-display text-3xl leading-none text-[var(--lime)] md:text-4xl">
              Built for moments.
            </h3>
            <p className="mt-3 text-sm text-white/60 font-label">
              Setiap tegukan dirancang untuk menemani harimu dengan baik.
            </p>
            <ul className="mt-8 space-y-4">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 text-xl">
                    {f.icon}
                  </span>
                  <span className="font-label text-xs font-bold uppercase tracking-widest text-white">
                    {f.title}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
