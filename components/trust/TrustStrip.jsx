export default function TrustStrip({ logos = [] }) {
  // Duplicate 4× for a seamless loop at any speed
  const all = [...logos, ...logos, ...logos, ...logos]

  return (
    <section className="bg-[#070B14] py-16 border-t border-b border-white/[0.05] overflow-hidden">
      <p className="text-center text-[10px] font-display font-medium tracking-[0.25em] text-white/28 uppercase mb-8">
        Brands we have worked with
      </p>

      <div className="relative">
        {/* Left edge fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #070B14, transparent)' }}
        />
        {/* Right edge fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #070B14, transparent)' }}
        />

        <div
          className="flex items-center gap-16 animate-marquee"
          style={{ width: 'max-content' }}
        >
          {all.map((src, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center justify-center px-4 opacity-35 hover:opacity-70 transition-opacity duration-300"
            >
              <img
                src={src}
                alt={`Client logo ${(i % logos.length) + 1}`}
                className="h-9 max-w-[130px] w-auto object-contain brightness-0 invert"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
