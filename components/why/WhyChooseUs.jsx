import { Globe, BarChart3, Wrench, Target, Check } from "lucide-react"

const stats = [
  { value: '50+',   label: 'Brands served globally',     color: '#D34E4E' },
  { value: '120%',  label: 'Average organic traffic lift', color: '#F2C14E' },
  { value: '3.2×',  label: 'Average client ROI',          color: '#4C77FF' },
  { value: '48h',   label: 'Free audit turnaround',        color: '#4ade80' },
]

const features = [
  {
    icon: Globe,
    title: "Global Timezone Support",
    desc: "Teams across timezones ensuring smooth communication and faster execution worldwide.",
    badge: "24/7",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    desc: "Weekly updates, monthly strategy calls, real dashboards, and clear KPI tracking. No fluff.",
    badge: "Weekly",
  },
  {
    icon: Wrench,
    title: "Domain Specialists, Not Generalists",
    desc: "Individual experts for SEO, B2B Lead Generation, Website Optimization, and DaaS.",
    badge: "Expert",
  },
  {
    icon: Target,
    title: "ROI-First Execution",
    desc: "Every deliverable is prioritized by revenue impact. No vanity metrics, no filler work.",
    badge: "Results",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-[#070B14] py-24 relative overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D34E4E 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section label */}
        <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
          Why choose us
        </p>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 xl:gap-24 items-start">

          {/* ── Left: Stats ── */}
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-12">
              Performance-driven agency trusted{' '}
              <span className="text-stroke-red">globally.</span>
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div
                  key={s.value}
                  className="rounded-2xl border border-white/[0.06] p-6"
                  style={{ background: 'rgba(13,18,32,0.6)' }}
                >
                  <div
                    className="text-4xl font-display font-extrabold mb-2"
                    style={{ color: s.color }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-white/40 leading-relaxed">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Features ── */}
          <div className="space-y-6 pt-2">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div
                  key={i}
                  className="group flex gap-5 p-5 rounded-2xl border border-white/[0.05] hover:border-white/[0.10] transition-all duration-300"
                  style={{ background: 'rgba(13,18,32,0.4)' }}
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[#D34E4E]/10 flex items-center justify-center mt-0.5 group-hover:bg-[#D34E4E]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#D34E4E]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="font-display font-bold text-white text-base">{f.title}</h3>
                      <span className="text-[9px] font-display font-bold tracking-widest text-[#D34E4E] border border-[#D34E4E]/30 rounded-full px-2 py-0.5 uppercase">
                        {f.badge}
                      </span>
                    </div>
                    <p className="text-sm text-white/45 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              )
            })}

            <div className="pt-2">
              <a
                href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B14] text-sm font-semibold hover:bg-gray-100 transition-colors"
              >
                Start with a free audit
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
