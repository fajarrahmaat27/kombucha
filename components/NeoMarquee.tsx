'use client';

const items = [
  { text: 'FRESH FLAVOR',   icon: '🍋' },
  { text: 'VARIETY WAVES',  icon: '🌊' },
  { text: 'COLD CRAFTED',   icon: '🧊' },
  { text: 'ORGANIC TEAS',   icon: '🍵' },
  { text: 'LIVE CULTURES',  icon: '🦠' },
  { text: 'LOW SUGAR',      icon: '✨' },
];

/* Duplicate to create seamless loop */
const loop = [...items, ...items, ...items];

export default function NeoMarquee() {
  return (
    <div
      className="relative overflow-hidden border-y-4 border-[var(--near-black)] bg-[var(--near-black)] py-5"
    >
      {/* Marquee track */}
      <div
        className="flex items-center gap-14 animate-marquee whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-5 flex-shrink-0">
            <span className="text-2xl select-none">{item.icon}</span>
            <span
              className="font-display text-2xl tracking-widest text-white"
              style={{ letterSpacing: '0.12em' }}
            >
              {item.text}
            </span>
            <span className="text-[var(--peach-coral)] text-xl">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
