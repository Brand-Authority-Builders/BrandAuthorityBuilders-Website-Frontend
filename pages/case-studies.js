import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import CTABanner from '../components/cta/CTABanner'
import { TrendingUp, Users, Search, ArrowRight } from "lucide-react"

const cases = [
  {
    brand: 'Delice Recipes',
    logo: '/images/delicerecipes.png',
    image: '/images/delice-recipes.png',
    industry: 'Food & Recipe Content',
    tag: 'SEO',
    tagColor: '#D34E4E',
    problem: 'Delice Recipes had a content-rich website but minimal organic visibility. Despite hundreds of recipe pages, the site ranked for fewer than 50 keywords and was receiving almost no search traffic.',
    actions: [
      'Comprehensive technical SEO audit — identified crawl budget waste, duplicate content, and missing schema markup',
      'Content restructuring: clustered 300+ recipes into strategic topical silos',
      'Implemented Recipe structured data (JSON-LD) across all pages',
      'On-page optimization targeting long-tail, high-intent recipe queries',
      'Internal linking architecture rebuilt to pass authority to key pages',
    ],
    results: [
      { metric: '+85%',   label: 'Organic traffic growth',  color: '#D34E4E' },
      { metric: '1,200+', label: 'Keywords ranked',          color: '#F2C14E' },
      { metric: 'Top 3',  label: 'Positions for core terms', color: '#4C77FF' },
    ],
    quote: 'The structured approach to topical authority completely transformed how Google sees our site. We went from invisible to ranking for over a thousand keywords in months.',
    quoteName: 'Delice Recipes Team',
  },
  {
    brand: 'NeoTires',
    logo: '/images/neotires-logo.png',
    image: '/images/neotires.png',
    industry: 'Automotive E-Commerce',
    tag: 'E-Commerce SEO',
    tagColor: '#4C77FF',
    problem: 'NeoTires was losing market share to larger players with bigger ad budgets. Organic search was an afterthought — category pages were thin, product descriptions were duplicated from manufacturer copy, and local visibility was almost zero.',
    actions: [
      'E-commerce SEO strategy: optimized 500+ product pages with unique, intent-matched copy',
      'Category page overhaul — added buyer guides, FAQs, and comparison tables',
      'Local SEO: claimed and optimized Google Business Profile across service locations',
      'Technical: fixed Core Web Vitals, implemented breadcrumb schema, resolved indexation issues',
      'Link building: earned placements on automotive blogs and review sites',
    ],
    results: [
      { metric: '+120%', label: 'Organic traffic',           color: '#D34E4E' },
      { metric: '+67%',  label: 'Organic revenue',           color: '#F2C14E' },
      { metric: '3.1×',  label: 'Return on SEO investment',  color: '#4ade80' },
    ],
    quote: 'We were skeptical that SEO could compete with paid ads for us, but the results speak for themselves. Organic traffic now drives more revenue than our Google Ads spend.',
    quoteName: 'NeoTires Marketing Team',
  },
]

export default function CaseStudies() {
  return (
    <Layout>
      <SEO
        title="Case Studies — Brand Authority Builders"
        description="Real SEO outcomes: Delice Recipes and NeoTires — problems, what we did, and the results."
      />

      {/* ── Hero ── */}
      <section className="relative bg-[#070B14] pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-texture pointer-events-none" />
        <div
          className="absolute -top-20 right-0 w-[600px] h-[600px] rounded-full opacity-12 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4C77FF, transparent 70%)' }}
        />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-5">
            Case studies
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
            Real SEO outcomes,{' '}
            <span className="text-stroke-red">clear playbooks.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Problems → What we did → Results. Here&apos;s how we helped Delice Recipes and NeoTires build lasting organic growth.
          </p>
        </div>
      </section>

      {/* ── Case study cards ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {cases.map((c, idx) => (
            <article
              key={c.brand}
              className="rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              {/* Header */}
              <div
                className="p-8 sm:p-10 border-b border-gray-100"
                style={{ background: idx % 2 === 0 ? '#FAFAFA' : '#F9FAFB' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl border border-gray-200 bg-white flex items-center justify-center overflow-hidden p-2">
                      <img src={c.logo} alt={c.brand} className="w-full h-auto object-contain" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-extrabold text-[#070B14]">{c.brand}</h2>
                      <p className="text-xs text-[#4A4F57]">{c.industry}</p>
                    </div>
                  </div>
                  <span
                    className="self-start sm:self-auto inline-block text-[11px] font-display font-bold tracking-widest uppercase px-4 py-2 rounded-full"
                    style={{ background: `${c.tagColor}15`, color: c.tagColor }}
                  >
                    {c.tag}
                  </span>
                </div>

                {/* Results strip */}
                <div className="flex flex-wrap gap-6">
                  {c.results.map((r) => (
                    <div key={r.label}>
                      <div
                        className="text-3xl font-display font-extrabold"
                        style={{ color: r.color }}
                      >
                        {r.metric}
                      </div>
                      <div className="text-xs text-[#4A4F57] mt-0.5">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="bg-white p-8 sm:p-10 grid lg:grid-cols-2 gap-12">
                {/* Problem */}
                <div>
                  <h3 className="font-display font-bold text-[#070B14] mb-3 text-lg">The Problem</h3>
                  <p className="text-[#4A4F57] text-sm leading-relaxed">{c.problem}</p>

                  {/* Quote */}
                  <div className="mt-8 border-l-2 border-[#D34E4E] pl-5">
                    <p className="text-[#4A4F57] text-sm leading-relaxed italic">&ldquo;{c.quote}&rdquo;</p>
                    <p className="text-xs text-[#D34E4E] font-semibold mt-2">— {c.quoteName}</p>
                  </div>
                </div>

                {/* Actions */}
                <div>
                  <h3 className="font-display font-bold text-[#070B14] mb-4 text-lg">What We Did</h3>
                  <ul className="space-y-3">
                    {c.actions.map((a, i) => (
                      <li key={i} className="flex gap-3 text-sm text-[#4A4F57] leading-relaxed">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: c.tagColor }}
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── More results teaser ── */}
      <section className="bg-[#070B14] py-20 border-t border-white/[0.05]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
            Your brand next
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-6">
            Ready to write your own case study?
          </h2>
          <a
            href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D34E4E] text-white font-semibold text-sm hover:bg-[#B73636] transition-all shadow-[0_0_32px_rgba(211,78,78,0.4)]"
          >
            Book a free audit
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <CTABanner />
    </Layout>
  )
}
