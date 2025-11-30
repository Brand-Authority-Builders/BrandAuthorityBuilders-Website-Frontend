import Link from 'next/link'

export default function ServicesGrid({ services = [] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-6">
      {services.map((s) => (
        <article key={s.slug} className="group relative rounded-2xl border p-6 bg-white shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm text-gray-600">{s.short}</p>

          <div className="mt-4 flex items-center justify-between">
            <Link href={`/services/${s.slug}`} className="text-sm font-medium text-[#D34E4E] hover:underline">Learn more →
            </Link>
            <span className="text-xs text-gray-400">Estimated timeline: 4-12 weeks</span>
          </div>
        </article>
      ))}
    </div>
  )
}
