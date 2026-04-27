import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import ServicesGrid from '../components/services/ServicesGrid'
import CTABanner from '../components/cta/CTABanner'
import { ArrowRight, CheckCircle2 } from "lucide-react"

const process = [
  {
    step: '01',
    title: 'Discovery & Audit',
    desc: 'We start with a deep-dive into your current digital position — technical audit, competitor analysis, and audience mapping. No assumptions.',
  },
  {
    step: '02',
    title: 'Strategy & Roadmap',
    desc: 'We build a prioritized 90-day roadmap tied to revenue goals, not vanity metrics. Every initiative has a clear ROI hypothesis.',
  },
  {
    step: '03',
    title: 'Execution & Optimization',
    desc: 'Our specialists execute the plan with weekly check-ins, transparent reporting, and continuous optimization based on real data.',
  },
  {
    step: '04',
    title: 'Scale & Compound',
    desc: 'As results compound, we identify the next highest-leverage opportunities to expand your digital authority and revenue base.',
  },
]

const seoCapabilities = [
  'Local SEO',
  'E-Commerce SEO',
  'Technical SEO',
  'On-Page Optimization',
  'Content-Led SEO',
  'Link Acquisition',
  'Generative Search (AI) SEO',
]

export default function Services() {
  return (
    <Layout>
      <SEO
        title="Services — Brand Authority Builders"
        description="SEO, B2B lead generation, website optimization, DaaS, and LinkedIn intelligence — built for measurable revenue growth."
      />

      {/* ── Hero ── */}
      <section className="relative bg-[#070B14] pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-texture pointer-events-none" />
        <div
          className="absolute -top-20 right-0 w-[600px] h-[600px] rounded-full opacity-12 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #D34E4E, transparent 70%)' }}
        />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-5">
            What we do
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-3xl">
            Services built for{' '}
            <span className="text-stroke-red">measurable</span>{' '}
            growth.
          </h1>
          <p className="text-white/50 text-lg max-w-2xl leading-relaxed mb-10">
            Every engagement starts with a revenue goal, not a deliverable list. We build the strategy, execute the work, and measure what actually matters.
          </p>
          <a
            href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D34E4E] text-white font-semibold text-sm hover:bg-[#B73636] transition-all shadow-[0_0_32px_rgba(211,78,78,0.4)]"
          >
            Book a free consultation
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ── Services grid ── */}
      <ServicesGrid />

      {/* ── SEO capabilities spotlight ── */}
      <section className="bg-[#070B14] py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
                SEO in depth
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
                Every SEO discipline, under one roof.
              </h2>
              <p className="text-white/50 leading-relaxed">
                From technical foundation to content strategy, link building to emerging AI search — we cover the full SEO stack so nothing falls through the cracks.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {seoCapabilities.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-3 p-4 rounded-xl border border-white/[0.06]"
                  style={{ background: 'rgba(13,18,32,0.6)' }}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D34E4E] shrink-0" />
                  <span className="text-sm text-white/65">{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
              How we work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070B14] max-w-xl mx-auto leading-tight">
              From audit to compounding growth
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p) => (
              <div
                key={p.step}
                className="group rounded-2xl border border-gray-100 bg-[#F9FAFB] p-7 hover:border-[#D34E4E]/25 hover:shadow-lg transition-all duration-300"
              >
                <div className="font-display text-5xl font-extrabold text-gray-100 mb-5 group-hover:text-[#D34E4E]/20 transition-colors">
                  {p.step}
                </div>
                <h3 className="font-display font-bold text-[#070B14] mb-3">{p.title}</h3>
                <p className="text-sm text-[#4A4F57] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </Layout>
  )
}
