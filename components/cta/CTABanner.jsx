// components/cta/CTABanner.jsx
import Link from 'next/link'

export default function CTABanner() {
  return (
    <section className="bg-[var(--brand-red)] py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl font-bold">Get a Free SEO Plan Within 48 Hours</h2>
        <p className="mt-3 text-white/90 max-w-2xl mx-auto">
          A personalized, ROI-first SEO strategy built specifically for your US/UK market.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="/contact"
            className="px-6 py-3 rounded-md bg-white text-[var(--brand-red)] font-semibold shadow"
          >
            Request My SEO Plan
          </Link>

          <Link
            href="/case-studies"
            className="px-6 py-3 rounded-md border border-white font-semibold"
          >
            View Case Studies
          </Link>
        </div>
      </div>
    </section>
  )
}
