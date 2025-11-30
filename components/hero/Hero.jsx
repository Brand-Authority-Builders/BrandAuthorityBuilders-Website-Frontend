import Link from 'next/link'
import Image from 'next/image'

export default function Hero({ data }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20">

      {/* Decorative glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[var(--brand-red)] opacity-[0.15] blur-[140px] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT SIDE */}
        <div className="animate-[fadeUp_0.8s_ease_0.1s_backwards]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
            {data.headline}
          </h1>

          <p className="mt-5 text-lg text-gray-700 max-w-lg">
            {data.sub}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-7 py-3 rounded-md bg-[var(--brand-red)] text-white font-semibold shadow-md shadow-red-200 hover:shadow-lg hover:shadow-red-300 transition"
            >
              Book a Strategy Call
            </Link>

            <Link
              href="/case-studies"
              className="px-7 py-3 rounded-md border border-gray-300 font-medium hover:bg-gray-100 transition"
            >
              View Case Studies
            </Link>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Free SEO plan within 48 hours — US & UK times available.
          </p>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div
          aria-hidden
          className="flex justify-center animate-[fadeUp_0.8s_ease_0.3s_backwards]"
        >
          <div className="rounded-3xl bg-white shadow-xl shadow-gray-200 p-4 w-full max-w-md relative">

            {/* Subtle floating badge */}
            <div className="absolute -top-4 -right-4 bg-[var(--brand-red)] text-white text-xs px-3 py-1 rounded-full shadow-md">
              +32% Avg Traffic Lift
            </div>

            <Image
              src="/images/graph.png"
              alt="SEO performance dashboard"
              width={700}
              height={420}
              className="rounded-xl w-full h-auto"
              priority
            />
          </div>
        </div>

      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  )
}
