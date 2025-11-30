// components/hero/Hero.jsx
import Link from 'next/link'
import Image from 'next/image'

export default function Hero({ data }) {
  return (
    <header className="bg-gradient-to-br from-white to-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{data.headline}</h1>
          <p className="mt-4 text-lg text-gray-700">{data.sub}</p>

          <div className="mt-8 flex gap-4">
            <Link href="/contact" className="px-6 py-3 rounded bg-[var(--brand-red)] text-white font-semibold">Book a Strategy Call</Link>
            <Link href="/case-studies" className="px-6 py-3 rounded border">View Case Studies</Link>
          </div>

          <p className="mt-3 text-sm text-gray-500">Free SEO plan within 48 hours — US & UK times available.</p>
        </div>

        <div aria-hidden className="flex justify-center">
          <div className="rounded-2xl p-4 bg-white shadow-lg w-full max-w-md">
            {/* placeholder image — use next/image for optimization */}
            <Image src="/images/hero-kpi.webp" alt="KPI mock" width={700} height={420} className="rounded" priority />
          </div>
        </div>
      </div>
    </header>
  )
}
