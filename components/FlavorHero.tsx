'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const flavors = [
  {
    id: 'original',
    name: 'Original Black Tea',
    shortName: 'Original',
    tag: 'BESTSELLER',
    tagColor: 'var(--magenta)',
    bgColor: '#f7e22e',
    accent: 'var(--amber-3)',
    image: '/images/Orange_kombucha_bottle_on_white_202608051156-removebg-preview.png',
    desc: 'Klasik, hangat, earthy. Diseduh dari teh hitam premium — asam-manisnya seimbang, aftertaste-nya bersih. Pintu masuk paling ramah buat yang baru coba kombucha.',
    profile: ['Asam sedang', 'Earthy', 'Ringan karamel'],
  },
  {
    id: 'butterflypea',
    name: 'Butterfly Pea',
    shortName: 'Bunga Telang',
    tag: 'FAN FAVE',
    tagColor: 'var(--violet-2)',
    bgColor: '#c67aa8',
    accent: 'var(--violet-3)',
    image: '/images/Purple_kombucha_bottle_on_white_202608051201-removebg-preview.png',
    desc: 'Floral, ringan, warna alami dari bunga telang tanpa pewarna tambahan. Rasanya lebih ringan, cocok diminum dingin di siang hari yang terik.',
    profile: ['Floral lembut', 'Light & fresh', 'Warna alami'],
  },
];

export default function FlavorWall() {
  const [active, setActive] = useState(flavors[0]);

  return (
    <section
      id="rasa"
      className="relative overflow-hidden py-20 px-6 transition-colors duration-700"
      style={{
        backgroundColor: active.bgColor,
        borderBottom: '6px solid var(--near-black)',
      }}
    >
      {/* Section heading */}
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="label-pill border-[var(--near-black)] text-[var(--near-black)]">
            Flavor wall
          </span>
          <h2 className="font-display mt-4 text-5xl leading-none text-[var(--near-black)] md:text-7xl">
            Temukan rasa<br />favoritmu.
          </h2>
        </motion.div>

        {/* Flavor switcher tabs */}
        <div className="mb-10 flex justify-center gap-4">
          {flavors.map((f) => (
            <button
              key={f.id}
              id={`flavor-tab-${f.id}`}
              onClick={() => setActive(f)}
              className="rounded-full border-4 border-[var(--near-black)] px-8 py-2.5 font-label text-xs font-bold uppercase tracking-widest transition-all"
              style={{
                backgroundColor: active.id === f.id ? 'var(--near-black)' : 'transparent',
                color: active.id === f.id ? 'var(--yellow)' : 'var(--near-black)',
                transform: active.id === f.id ? 'scale(1.05)' : 'scale(1)',
                boxShadow: active.id === f.id ? '4px 4px 0 rgba(0,0,0,0.3)' : 'none',
              }}
            >
              {f.shortName}
            </button>
          ))}
        </div>

        {/* Flavor detail card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center"
          >
            {/* Bottle image */}
            <div className="relative mx-auto h-[380px] w-[240px] sm:h-[460px] sm:w-[280px]">
              {/* Circular backdrop */}
              <div
                className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border-8 border-[var(--near-black)] opacity-30"
                style={{ backgroundColor: active.accent }}
              />
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'relative', width: '100%', height: '100%' }}
              >
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(max-width:640px) 240px, 280px"
                  className="object-contain drop-shadow-[12px_12px_0_rgba(0,0,0,0.5)]"
                  priority
                />
              </motion.div>

              {/* Tag badge */}
              <div
                className="absolute -top-3 right-0 rounded-full border-4 border-[var(--near-black)] px-4 py-1 font-label text-[0.55rem] font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_var(--near-black)]"
                style={{ backgroundColor: active.tagColor }}
              >
                {active.tag}
              </div>
            </div>

            {/* Text content */}
            <div>
              <h3 className="font-display text-4xl leading-tight text-[var(--near-black)] md:text-5xl">
                {active.name}
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--near-black)]/70">
                {active.desc}
              </p>

              {/* Flavor profile pills */}
              <div className="mt-6 flex flex-wrap gap-3">
                {active.profile.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border-2 border-[var(--near-black)] bg-white/50 px-4 py-1 font-label text-[0.6rem] font-bold uppercase tracking-widest text-[var(--near-black)]"
                  >
                    {p}
                  </span>
                ))}
              </div>

              <a
                href="#pesan"
                className="mt-8 inline-block rounded-full border-4 border-[var(--near-black)] bg-[var(--near-black)] px-8 py-3.5 font-label text-xs font-bold uppercase tracking-widest text-[var(--lime)] shadow-[5px_5px_0_rgba(0,0,0,0.4)] transition-all hover:-translate-y-1"
              >
                Pesan Rasa Ini
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
