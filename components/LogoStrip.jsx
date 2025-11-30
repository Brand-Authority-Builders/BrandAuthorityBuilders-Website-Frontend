import Image from "next/image"

export default function LogoStrip({ logos = [] }) {
  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title (optional) */}
        {/* <h3 className="text-center text-sm font-medium tracking-wide mb-8" style={{ color: "var(--slate)" }}>
          Trusted by growing US & UK brands
        </h3> */}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 justify-items-center">

          {logos.length === 0
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="w-28 h-12 rounded-lg shadow-sm flex items-center justify-center text-xs"
                  style={{
                    background: "var(--mist)",
                    color: "var(--slate)",
                  }}
                >
                  Logo {i + 1}
                </div>
              ))
            : logos.map((src, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center transition-all duration-300 opacity-80 hover:opacity-100 hover:scale-[1.03]"
                >
                  <Image
                    src={src}
                    alt={`Brand logo ${i + 1}`}
                    width={200}
                    height={80}
                    className="object-cover max-h-10 grayscale hover:grayscale-0 transition duration-300"
                  />
                </div>
              ))}
        </div>

        {/* Decorative low-opacity gradient line under section */}
        <div
          className="mx-auto mt-10 h-[2px] w-24 rounded-full opacity-40"
          style={{
            background:
              "linear-gradient(90deg, var(--brand-red), var(--accent-gold), var(--accent-blue))",
          }}
        />

      </div>
    </section>
  )
}

