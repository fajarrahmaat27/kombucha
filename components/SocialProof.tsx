'use client';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah K.',
    location: 'Jakarta',
    text: 'Butterfly Pea-nya ringan banget. Ga eneg kayak kombucha lain yang pernah aku coba!',
    rating: 5,
  },
  {
    name: 'Adit R.',
    location: 'Pekanbaru',
    text: 'Original-nya pas buat yang baru mulai — asemnya masih bersahabat. Udah langganan tiap bulan.',
    rating: 5,
  },
  {
    name: 'Nadia S.',
    location: 'Bandung',
    text: 'Suka banget karena kerasa memang home-made. Bukan yang pabrikan abal-abal.',
    rating: 5,
  },
];

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/bu.bucha.id/', icon: '📸' },
  { label: 'TikTok',    href: '#', icon: '🎵' },
];

export default function SocialProof() {
  return (
    <section
      id="ulasan"
      className="bg-[var(--electric-indigo)] py-20 px-6"
      style={{ borderBottom: '6px solid var(--near-black)' }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="label-pill border-[var(--tropical-teal)] text-[var(--tropical-teal)]">
              As seen on socials
            </span>
            <h2
              className="font-display mt-4 text-5xl leading-none md:text-6xl"
              style={{ color: 'white' }}
            >
              Kata mereka<br />
              <span style={{ color: 'var(--magenta)' }}>tentang bu.bucha.</span>
            </h2>
          </div>

          {/* Social links */}
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 text-xl transition-all hover:border-[var(--lime)] hover:bg-[var(--lime)]/20"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="rounded-2xl border-4 border-white/10 bg-white/5 p-7 backdrop-blur-sm"
              style={{ boxShadow: '0 0 0 0 transparent' }}
              whileHover={{ borderColor: 'var(--lime)', transition: { duration: 0.2 } }}
            >
              {/* Stars */}
              <div className="flex gap-1 text-[var(--yellow)] text-lg mb-4">
                {'★'.repeat(t.rating)}
              </div>
              <p className="text-base leading-relaxed italic" style={{ color: 'rgba(255,255,255,0.85)' }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 font-bold"
                  style={{ borderColor: 'var(--magenta)', backgroundColor: 'rgba(232,23,93,0.2)', color: 'var(--magenta)' }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-label text-xs font-bold uppercase tracking-wide" style={{ color: 'white' }}>
                    {t.name}
                  </p>
                  <p className="font-label text-[0.6rem]" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.location}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
