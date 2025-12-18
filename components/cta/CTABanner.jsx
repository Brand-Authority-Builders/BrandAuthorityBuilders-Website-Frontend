// components/cta/CTABanner.jsx
import Link from 'next/link'

export default function CTABanner() {
  return (
     <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl bg-gradient-to-r from-[#6366f1] to-[#ff7a7a] text-white p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold">Ready to grow predictable organic revenue?</h3>
              <p className="mt-2 text-white/90">Book a short audit call and we’ll show 3 quick wins you can implement in 30 days.</p>
            </div>

            <div className="flex gap-3">
              <a href="/contact" className="px-5 py-3 bg-white text-[#0b1220] rounded-full font-semibold shadow">Book audit</a>
              <a href="/services" className="px-5 py-3 border border-white/40 rounded-full text-white">View services</a>
            </div>
          </div>
        </div>
      </section>
  )
}
