import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import CTABanner from '../components/cta/CTABanner'
import { Chrome, Zap, Database, Download, Users, ArrowRight, CheckCircle2, Search, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Search,
    title: 'Real-time contact intelligence',
    desc: 'See verified email addresses, phone numbers, and job titles enriched directly on any LinkedIn profile — without leaving the page.',
    accent: '#D34E4E',
  },
  {
    icon: Zap,
    title: 'Intent signals at a glance',
    desc: 'Understand who is actively looking to buy right now with behavioral intent signals layered on top of profile data.',
    accent: '#F2C14E',
  },
  {
    icon: Database,
    title: 'One-click data export',
    desc: 'Export enriched contact data instantly to your CRM, outreach tool, or a CSV. No manual data entry, no copy-paste.',
    accent: '#4C77FF',
  },
  {
    icon: BarChart3,
    title: 'Bulk prospecting',
    desc: 'Enrich entire LinkedIn search result pages in one click — ideal for SDRs and growth teams building targeted lists fast.',
    accent: '#4ade80',
  },
]

const useCases = [
  { title: 'SDRs & Sales Teams',       desc: 'Cut research time from hours to minutes. Find verified contact data without leaving LinkedIn.' },
  { title: 'Recruiters',               desc: 'Get direct contact info for candidates and reach out with confidence.' },
  { title: 'Growth Marketers',         desc: 'Build hyper-targeted prospect lists enriched with intent data.' },
  { title: 'Founders & GTM Leaders',   desc: 'Prospect at the speed of thought — identify and reach key decision-makers instantly.' },
]

const steps = [
  { step: '01', title: 'Install the extension',   desc: 'Add it to Chrome from the Web Store in under 60 seconds. Free to start.' },
  { step: '02', title: 'Visit any LinkedIn profile', desc: 'The extension activates automatically and enriches the profile in real time.' },
  { step: '03', title: 'Access contact data',     desc: 'See verified email, phone, company data, and intent signals instantly.' },
  { step: '04', title: 'Export or reach out',     desc: 'Export to CSV or send directly to your CRM. Start conversations faster.' },
]

export default function LinkedInExtension() {
  return (
    <Layout>
      <SEO
        title="LinkedIn Chrome Extension — Brand Authority Builders"
        description="Real-time contact intelligence and intent signals directly inside LinkedIn. Free to start."
      />

      {/* ── Hero ── */}
      <section className="relative bg-[#070B14] pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-texture pointer-events-none" />
        <div
          className="absolute top-0 right-0 w-[700px] h-[600px] rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4C77FF, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-08 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #D34E4E, transparent 70%)' }}
        />

        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#4C77FF]/15 flex items-center justify-center">
              <Chrome className="w-5 h-5 text-[#4C77FF]" />
            </div>
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#4C77FF] uppercase">
              Chrome Extension
            </p>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-3xl">
            Prospect at the{' '}
            <span className="text-stroke-red">speed</span>{' '}
            of thought.
          </h1>

          <p className="text-white/50 text-lg max-w-xl leading-relaxed mb-10">
            Our LinkedIn Chrome extension delivers real-time contact intelligence and intent signals directly inside LinkedIn — no tab switching, no manual research.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://chromewebstore.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4C77FF] text-white font-semibold text-sm hover:bg-[#3A5FCC] transition-all shadow-[0_0_32px_rgba(76,119,255,0.4)] hover:shadow-[0_0_48px_rgba(76,119,255,0.6)]"
            >
              <Download className="w-4 h-4" />
              Add to Chrome — Free
            </a>
            <a
              href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/[0.10] text-white/60 font-medium text-sm hover:text-white hover:border-white/25 transition-all"
            >
              Book a demo
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-12 pt-12 border-t border-white/[0.06]">
            {[
              { value: 'Free',    label: 'To get started',      color: '#4ade80' },
              { value: '60s',     label: 'To install',          color: '#F2C14E' },
              { value: '10×',     label: 'Faster prospecting',  color: '#4C77FF' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-display font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs text-white/38 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-14">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
              Features
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070B14] leading-tight max-w-md">
              Everything you need to prospect smarter.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div
                  key={i}
                  className="group relative rounded-2xl border border-gray-100 bg-[#F9FAFB] p-7 hover:border-[#4C77FF]/25 hover:shadow-lg transition-all duration-300"
                >
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 50% 0%, ${f.accent}06 0%, transparent 70%)` }}
                  />
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${f.accent}12` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: f.accent }} />
                  </div>
                  <h3 className="font-display font-bold text-[#070B14] text-lg mb-3">{f.title}</h3>
                  <p className="text-sm text-[#4A4F57] leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-[#070B14] py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
              How it works
            </p>
            <h2 className="font-display text-4xl font-extrabold text-white">
              From install to insight in 60 seconds
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-white/[0.07] p-6"
                style={{ background: 'rgba(13,18,32,0.6)' }}
              >
                <div className="font-display text-5xl font-extrabold text-white/8 mb-5">{s.step}</div>
                <h3 className="font-display font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use cases ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
              Who it&apos;s for
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#070B14]">Built for revenue teams</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {useCases.map((u, i) => (
              <div
                key={i}
                className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-[#F9FAFB] hover:border-[#4C77FF]/25 hover:shadow-md transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-[#4C77FF] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-[#070B14] mb-1">{u.title}</h3>
                  <p className="text-sm text-[#4A4F57] leading-relaxed">{u.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-4 flex-wrap">
            <a
              href="https://chromewebstore.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4C77FF] text-white text-sm font-semibold hover:bg-[#3A5FCC] transition-colors"
            >
              <Download className="w-4 h-4" />
              Add to Chrome — Free
            </a>
            <a
              href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-[#070B14] text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Book a team demo
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <CTABanner />
    </Layout>
  )
}
