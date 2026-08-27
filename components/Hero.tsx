import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--pink)] pb-16 pt-14 sm:pt-20">
      {/* scribble accents */}
      <svg aria-hidden className="absolute left-6 top-40 h-10 w-10 text-black sm:left-16" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M4 10c6 2 6 8 0 10M4 22c6 2 6 8 0 10" />
      </svg>
      <svg aria-hidden className="absolute right-8 top-52 h-10 w-10 text-black sm:right-20" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M4 10c6 2 6 8 0 10M4 22c6 2 6 8 0 10" />
      </svg>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h1 className="font-display text-balance overflow-hidden text-5xl font-black uppercase leading-[0.95] tracking-tight text-black sm:text-6xl md:text-7xl">
          <span className="block animate-drop-in">Pop kombucha</span>
          <span className="block animate-drop-in-delay">lebih keras.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-md text-sm text-black/70 sm:text-base">
          Redesain brutalist penuh warna untuk bu.bucha: rasa mencolok, botol
          jumbo, energi stiker, tanpa nada suram.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#pesan"
            className="rounded-full border-2 border-black bg-[var(--lime)] px-6 py-2.5 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
          >
            Beli sekarang
          </a>
          <a
            href="#rasa"
            className="rounded-full border-2 border-black bg-white px-6 py-2.5 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
          >
            Jelajahi rasa
          </a>
        </div>
      </div>

      {/* bottle + splash composition */}
      <div className="relative mx-auto mt-10 h-[360px] max-w-3xl sm:h-[440px]">
        {/* splash burst */}
        <svg
          aria-hidden
          viewBox="0 0 400 400"
          className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 text-[var(--pink-soft)] sm:h-[420px] sm:w-[420px]"
        >
          <path
            fill="currentColor"
            d="M200 10 L225 120 L320 60 L255 150 L390 150 L270 190 L390 240 L255 235 L320 330 L225 265 L200 390 L175 265 L80 330 L145 235 L10 240 L130 190 L10 150 L145 150 L80 60 L175 120 Z"
          />
        </svg>

        {/* ice cubes */}
        <div aria-hidden className="animate-float-slow absolute left-[6%] top-[8%] h-10 w-10 rotate-12 rounded-md border-2 border-black/20 bg-white/70 backdrop-blur-sm sm:h-14 sm:w-14" />
        <div aria-hidden className="animate-float-slow absolute right-[10%] top-[4%] h-8 w-8 -rotate-12 rounded-md border-2 border-black/20 bg-white/70 backdrop-blur-sm sm:h-12 sm:w-12" />
        <div aria-hidden className="animate-float-slow absolute bottom-[10%] left-[10%] h-9 w-9 rotate-6 rounded-md border-2 border-black/20 bg-white/70 backdrop-blur-sm sm:h-12 sm:w-12" />

        {/* blueberry-ish dot cluster */}
        <div aria-hidden className="absolute right-[6%] bottom-[16%] flex -space-x-1.5">
          <span className="h-4 w-4 rounded-full bg-[var(--violet-3)] sm:h-5 sm:w-5" />
          <span className="h-4 w-4 translate-y-2 rounded-full bg-[var(--violet-2)] sm:h-5 sm:w-5" />
          <span className="h-4 w-4 rounded-full bg-[var(--violet-3)] sm:h-5 sm:w-5" />
        </div>

        {/* bottles */}
        <div className="animate-pop-in absolute left-[30%] top-[6%] h-[300px] w-[150px] -translate-x-1/2 -rotate-6 sm:h-[360px] sm:w-[180px]">
          <Image src="/images/bottle-original.jpg" alt="bu.bucha Original Black Tea" fill sizes="180px" className="object-contain drop-shadow-2xl" priority />
        </div>
        <div className="animate-pop-in absolute left-[68%] top-0 h-[320px] w-[160px] -translate-x-1/2 rotate-6 sm:h-[390px] sm:w-[195px]">
          <Image src="/images/bottle-butterflypea.jpg" alt="bu.bucha Butterfly Pea" fill sizes="195px" className="object-contain drop-shadow-2xl" priority />
        </div>
      </div>

      {/* wavy bottom edge */}
      <svg
        aria-hidden
        className="hero-wave-bottom"
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 10 Q10 0 20 10 T40 10 T60 10 T80 10 T100 10 T120 10 T140 10 T160 10 T180 10 T200 10 T220 10 T240 10 T260 10 T280 10 T300 10 T320 10 T340 10 T360 10 T380 10 T400 10 V20 H0 Z"
          fill="var(--cream)"
        />
      </svg>
    </section>
  );
}
