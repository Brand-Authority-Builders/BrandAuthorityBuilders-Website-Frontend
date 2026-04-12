import Link from 'next/link'
import { ArrowRight, Calendar } from "lucide-react"

export default function CTABanner() {
  return (
    <section className="relative bg-[#040810] py-28 overflow-hidden">

      {/* ── Background effects ── */}
      {/* Red beam spotlight */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(211,78,78,0.22) 0%, transparent 65%)' }}
      />
      {/* Grid texture */}
      <div className="absolute inset-0 grid-texture opacity-60 pointer-events-none" />
      {/* Top border line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(211,78,78,0.4), transparent)' }} />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.04] text-xs font-display font-medium tracking-widest text-white/40 uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D34E4E]" style={{ boxShadow: '0 0 8px #D34E4E' }} />
          Ready to grow?
        </div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 max-w-3xl mx-auto">
          Ready to build{' '}
          <span className="text-stroke-red">predictable</span>{' '}
          organic revenue?
        </h2>

        <p className="text-white/45 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Book a short audit call and we&apos;ll identify 3 quick wins you can implement in 30 days — completely free.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#D34E4E] text-white font-semibold text-sm hover:bg-[#B73636] transition-all duration-200 shadow-[0_0_40px_rgba(211,78,78,0.45)] hover:shadow-[0_0_60px_rgba(211,78,78,0.65)] hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4" />
            Book a free audit call
          </a>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/[0.10] text-white/55 font-medium text-sm hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition-all duration-200"
          >
            Explore services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Social proof under CTA */}
        <p className="mt-10 text-xs text-white/25 tracking-wide">
          Free analysis & strategy delivered within 48 hours · No commitment required
        </p>

      </div>
    </section>
  )
}
