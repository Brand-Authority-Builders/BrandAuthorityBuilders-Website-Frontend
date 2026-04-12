import Link from 'next/link'
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react"

export default function Hero({ data }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#070B14]">

      {/* ── Background atmosphere ── */}
      <div className="absolute inset-0 grid-texture pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Red glow — top right */}
        <div
          className="absolute -top-40 -right-20 w-[700px] h-[700px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #D34E4E 0%, transparent 70%)' }}
        />
        {/* Blue glow — bottom left */}
        <div
          className="absolute -bottom-60 -left-40 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #4C77FF 0%, transparent 70%)' }}
        />
        {/* Gold glow — center */}
        <div
          className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[400px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #F2C14E 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-[1fr_460px] gap-16 xl:gap-24 items-center">

          {/* ── Left: Text ── */}
          <div style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s backwards' }}>

            {/* Trust pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs font-medium text-white/60 mb-8 font-display tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#4ade80]" style={{ boxShadow: '0 0 8px #4ade80' }} />
              Trusted by 50+ global brands
            </div>

            {/* Headline */}
            <h1 className="font-display leading-[0.88] tracking-tight mb-7">
              <span
                className="block text-[clamp(3rem,8vw,5.5rem)] text-white font-extrabold"
              >
                {data?.headline?.split(' ').slice(0, 2).join(' ') || 'Helping brands'}
              </span>
              <span
                className="block text-[clamp(3rem,8vw,5.5rem)] font-extrabold text-stroke-red"
              >
                {data?.headline?.split(' ').slice(2, 4).join(' ') || 'grow digitally'}
              </span>
              <span
                className="block text-[clamp(3rem,8vw,5.5rem)] text-white font-extrabold"
              >
                {data?.headline?.split(' ').slice(4).join(' ') || 'at a global level.'}
              </span>
            </h1>

            <p className="text-white/50 text-lg max-w-xl mb-10 leading-relaxed">
              {data?.sub || 'Get more customers, clients, and revenue with Brand Authority Builders.'}
              {' '}ROI-first strategy, executed by specialists.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D34E4E] text-white font-semibold text-sm hover:bg-[#B73636] transition-all duration-200 shadow-[0_0_32px_rgba(211,78,78,0.42)] hover:shadow-[0_0_52px_rgba(211,78,78,0.64)] hover:-translate-y-0.5"
              >
                Book a Strategy Call
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/[0.12] text-white/60 font-medium text-sm hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition-all duration-200"
              >
                View Results
              </Link>
            </div>

            {/* Stat bar */}
            <div
              className="flex flex-wrap gap-10 mt-12 pt-12 border-t border-white/[0.07]"
              style={{ animation: 'fadeInUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.4s backwards' }}
            >
              {[
                { value: '120%', label: 'Avg. Traffic Lift',  color: '#D34E4E' },
                { value: '3.2×', label: 'Average ROI',        color: '#F2C14E' },
                { value: '50+',  label: 'Brands Served',      color: '#4C77FF' },
                { value: '48h',  label: 'Free Audit Turnaround', color: '#4ade80' },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-3xl font-display font-bold"
                    style={{ color: s.color }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-white/38 mt-1 tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Dashboard visual ── */}
          <div
            className="hidden lg:block relative"
            style={{ animation: 'fadeInUp 0.9s cubic-bezier(0.22,1,0.36,1) 0.25s backwards' }}
          >
            {/* Main card */}
            <div className="relative rounded-2xl border border-white/[0.08] overflow-hidden"
              style={{ background: 'rgba(13,18,32,0.7)', backdropFilter: 'blur(24px)' }}>
              <div className="px-6 pt-5 pb-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D34E4E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F2C14E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4ade80]" />
                  <span className="ml-2 text-xs text-white/30 font-display tracking-widest uppercase">
                    Performance Dashboard
                  </span>
                </div>
              </div>
              <div className="p-5">
                <img
                  src="/images/graph.png"
                  alt="SEO performance dashboard"
                  className="w-full h-auto rounded-xl"
                />
              </div>
              {/* Bottom overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 h-28"
                style={{ background: 'linear-gradient(to top, rgba(13,18,32,0.95) 0%, transparent 100%)' }}
              />
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-3">
                {[
                  { n: '120%', l: 'Traffic' },
                  { n: '85%',  l: 'Leads'   },
                  { n: '3.2×', l: 'ROI'     },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-xl border border-white/[0.08] px-3 py-2.5 text-center"
                    style={{ background: 'rgba(7,11,20,0.7)', backdropFilter: 'blur(8px)' }}
                  >
                    <div className="text-xl font-display font-bold text-[#D34E4E]">{s.n}</div>
                    <div className="text-[10px] text-white/35 mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card — ROI */}
            <div
              className="absolute -left-10 top-[38%] rounded-xl border border-white/[0.08] px-4 py-3.5 shadow-2xl animate-float"
              style={{ background: 'rgba(13,18,32,0.9)', backdropFilter: 'blur(20px)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(242,193,78,0.12)' }}>
                  <TrendingUp className="w-4 h-4 text-[#F2C14E]" />
                </div>
                <div>
                  <div className="text-white text-sm font-display font-bold">3.2× ROI</div>
                  <div className="text-white/35 text-[10px]">Average return</div>
                </div>
              </div>
            </div>

            {/* Floating card — Clients */}
            <div
              className="absolute -right-6 top-6 rounded-xl border border-white/[0.08] px-4 py-3.5 shadow-2xl animate-float-alt"
              style={{ background: 'rgba(13,18,32,0.9)', backdropFilter: 'blur(20px)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(76,119,255,0.12)' }}>
                  <Users className="w-4 h-4 text-[#4C77FF]" />
                </div>
                <div>
                  <div className="text-white text-sm font-display font-bold">50+ Clients</div>
                  <div className="text-white/35 text-[10px]">Globally</div>
                </div>
              </div>
            </div>

            {/* Floating card — Free audit */}
            <div
              className="absolute -right-4 bottom-28 rounded-xl border border-white/[0.08] px-4 py-3.5 shadow-2xl animate-float"
              style={{ background: 'rgba(13,18,32,0.9)', backdropFilter: 'blur(20px)', animationDelay: '0.8s' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(74,222,128,0.1)' }}>
                  <Zap className="w-4 h-4 text-[#4ade80]" />
                </div>
                <div>
                  <div className="text-white text-sm font-display font-bold">Free Audit</div>
                  <div className="text-white/35 text-[10px]">Within 48 hours</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom gradient fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #070B14)' }}
      />
    </section>
  )
}
