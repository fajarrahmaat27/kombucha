const badges = [
  { icon: "🫧", label: "Raw & Probiotik" },
  { icon: "🍑", label: "Rasa Original" },
  { icon: "🌸", label: "Bunga Telang" },
  { icon: "🧊", label: "Fermentasi Dingin" },
];

export default function BadgeStrip() {
  return (
    <div className="relative z-10 border-y-2 border-black bg-[var(--near-black)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-4 text-xs font-bold uppercase tracking-wide text-white sm:justify-between sm:text-sm">
        {badges.map((b, i) => (
          <span key={b.label} className="flex items-center gap-2">
            <span aria-hidden>{b.icon}</span>
            {b.label}
            {i < badges.length - 1 && (
              <span aria-hidden className="ml-8 hidden text-[var(--lime)] sm:inline">
                ◆
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
