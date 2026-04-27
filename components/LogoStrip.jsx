export default function LogoStrip({ logos = [] }) {
  const items = logos.length > 0 ? logos : []

  if (items.length === 0) return null

  return (
    <section className="py-14 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-center text-[10px] font-display font-semibold tracking-[0.22em] text-gray-300 uppercase mb-10">
          Brands we have worked with
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10">
          {items.map((src, i) => (
            <div
              key={i}
              className="flex items-center justify-center opacity-40 hover:opacity-80 transition-opacity duration-300"
            >
              <img
                src={src}
                alt={`Brand logo ${i + 1}`}
                className="h-8 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
