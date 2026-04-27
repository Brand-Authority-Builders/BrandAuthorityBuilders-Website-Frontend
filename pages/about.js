import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import CTABanner from '../components/cta/CTABanner'
import Link from 'next/link'
import { ArrowRight, Search, BarChart, Rocket, Monitor, Share2, Database, Globe, Target, Users, TrendingUp } from "lucide-react"

const services = [
  { icon: Search,    title: "Search Engine Optimization",      desc: "Including Generative Search Optimization for AI-driven platforms" },
  { icon: BarChart,  title: "B2B Lead Generation",             desc: "Powered by Data as a Service (DaaS) and high-intent audience data" },
  { icon: Rocket,    title: "Go-To-Market Strategy",           desc: "To accelerate customer acquisition and revenue growth" },
  { icon: Monitor,   title: "Website Optimization & UI/UX",   desc: "Based on real user behavior and conversion data" },
  { icon: Share2,    title: "Social Media Strategy",           desc: "To build authority, engagement, and brand presence" },
  { icon: Database,  title: "Data & Growth Tools",             desc: "Including our LinkedIn contact intelligence Chrome extension" },
]

const values = [
  { icon: BarChart,  title: "Data-led",           desc: "Decisions informed by insights, not assumptions" },
  { icon: Users,     title: "User-centric",        desc: "Optimized for how real people discover, engage, and convert" },
  { icon: Target,    title: "Technology-driven",   desc: "Leveraging modern tools, AI, and automation" },
  { icon: TrendingUp,title: "Outcome-focused",     desc: "Every initiative measured by revenue impact" },
]

export default function About() {
  return (
    <Layout>
      <SEO
        title="About — Brand Authority Builders"
        description="We're a performance-driven digital marketing agency helping brands grow their digital authority globally."
      />

      {/* ── Hero ── */}
      <section className="relative bg-[#070B14] pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-texture pointer-events-none" />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #D34E4E, transparent 70%)' }}
        />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-5">
            About us
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-3xl">
            We build digital{' '}
            <span className="text-stroke-red">authority</span>{' '}
            that converts.
          </h1>
          <p className="text-white/55 text-lg max-w-2xl leading-relaxed">
            Brand Authority Builders is a performance-driven digital marketing agency that partners with ambitious brands to build lasting digital authority and drive measurable growth — globally.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
                Our mission
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070B14] leading-tight mb-6">
                ROI-first strategy, executed by specialists.
              </h2>
              <p className="text-[#4A4F57] leading-relaxed mb-6">
                We exist to help brands unlock the full potential of digital channels — not through guesswork, but through rigorous data analysis, deep domain expertise, and a relentless focus on outcomes that matter: more customers, more revenue, stronger brand equity.
              </p>
              <p className="text-[#4A4F57] leading-relaxed">
                Our team brings together specialists in SEO, B2B lead generation, website optimization, and data intelligence — coordinated around your specific revenue goals, not vanity metrics.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '50+',  label: 'Global brand clients',     color: '#D34E4E' },
                { value: '120%', label: 'Avg. traffic lift',         color: '#F2C14E' },
                { value: '3.2×', label: 'Average client ROI',        color: '#4C77FF' },
                { value: '4+',   label: 'Years of expertise',        color: '#4ade80' },
              ].map((s) => (
                <div
                  key={s.value}
                  className="rounded-2xl border border-gray-100 p-6 bg-[#F9FAFB]"
                >
                  <div
                    className="text-4xl font-display font-extrabold mb-1"
                    style={{ color: s.color }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-[#4A4F57] leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Approach ── */}
      <section className="bg-[#070B14] py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
              How we work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
              Our approach to growth
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-white/[0.07] p-6 transition-all hover:border-white/[0.13]"
                  style={{ background: 'rgba(13,18,32,0.6)' }}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D34E4E]/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#D34E4E]" />
                  </div>
                  <h3 className="font-display font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Services overview ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
              What we offer
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#070B14]">Core capabilities</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <div
                  key={i}
                  className="group flex gap-4 p-5 rounded-2xl border border-gray-100 bg-[#F9FAFB] hover:border-[#D34E4E]/25 hover:shadow-lg transition-all duration-300"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-[#D34E4E]/08 flex items-center justify-center group-hover:bg-[#D34E4E]/12 transition-colors">
                    <Icon className="w-5 h-5 text-[#D34E4E]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#070B14] text-sm mb-1">{s.title}</h3>
                    <p className="text-xs text-[#4A4F57] leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#070B14] text-white text-sm font-semibold hover:bg-[#111827] transition-colors"
            >
              Explore all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </Layout>
  )
}
