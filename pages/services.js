// pages/services.jsx
import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

export default function Services({ services }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Brand Authority Builders — SEO Services",
    "url": "https://yourdomain.com/services",
    "description":
      "SEO services (Local, E-Commerce, Technical, On-Page, Content Marketing, Link Building, Generative Search Engines SEO) that increase organic traffic and revenue.",
    "serviceType": services.map((s) => s.title),
    "provider": {
      "@type": "Organization",
      "name": "Brand Authority Builders",
      "url": "https://yourdomain.com",
    },
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <SEO title="SEO Services — Brand Authority Builders" />
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-12 flex-1">
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            Our SEO Services
          </h1>
          <p className="mt-3 text-gray-600 max-w-2xl">
            Each service is structured as: Problem → What we do → Benefits → Deliverables → Timeline.
          </p>
        </header>

        <section
          aria-label="Services list"
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <article
              key={s.slug}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 border border-gray-100"
              aria-labelledby={`service-${s.slug}-title`}
              itemScope
              itemType="https://schema.org/Service"
            >
              {/* CARD HEADER */}
              <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-[rgba(255,88,88,0.12)] to-[rgba(99,102,241,0.06)]">
                <div className="w-12 h-12 rounded-xl bg-white/90 flex items-center justify-center shadow-sm">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 13h4v7H3zM10 3h4v17h-4zM17 8h4v12h-4z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                <div>
                  <h2
                    id={`service-${s.slug}-title`}
                    className="text-lg font-semibold text-gray-900"
                  >
                    {s.title}
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">{s.short}</p>
                </div>
              </div>

              {/* CARD BODY */}
              <div className="p-6 space-y-4">
                {s.content && (
                  <p className="text-sm text-gray-700 leading-relaxed">{s.content}</p>
                )}

                <dl className="text-sm space-y-3 text-gray-800">
                  <div>
                    <dt className="font-medium text-gray-700">Problem</dt>
                    <dd className="mt-1 text-gray-600">{s.problem}</dd>
                  </div>

                  <div>
                    <dt className="font-medium text-gray-700">What we do</dt>
                    <dd className="mt-1 text-gray-600">{s.what}</dd>
                  </div>

                  <div>
                    <dt className="font-medium text-gray-700">Benefits</dt>
                    <dd className="mt-1 text-gray-600">{s.benefits}</dd>
                  </div>

                  <div>
                    <dt className="font-medium text-gray-700">Deliverables</dt>
                    <dd className="mt-1 text-gray-600">{s.deliverables}</dd>
                  </div>
                </dl>
              </div>

              {/* CLEAN FOOTER (FIXED) */}
              <div className="px-6 pb-6 mt-2 border-t pt-4">
                {/* Timeline */}
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700 mb-4">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 7v5l3 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{s.timeline}</span>
                </span>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Link
                    href={`/services/${s.slug}`}
                    className="flex-1 text-center px-4 py-2 rounded-lg bg-[var(--brand-red)] text-white text-sm font-medium hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--brand-red)]"
                  >
                    Learn more
                  </Link>

                  <Link
                    href="/contact"
                    className="flex-1 text-center px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50"
                  >
                    Book a call
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}

/* STATIC DATA */
export async function getStaticProps() {
  const services = [
    {
      title: 'Local SEO',
      slug: 'local-seo',
      short: 'Dominate your local market',
      content:
        'Local SEO focuses on making your business the obvious choice for customers near you — maps, local packs, and on-site signals that convert searchers into visitors.',
      problem: 'Poor local visibility and low inbound footfall or calls despite having a physical location.',
      what:
        'We optimize Google Business Profile, implement local schema, build high-quality citations, and produce location-specific content and review strategies.',
      benefits:
        'Higher visibility in local packs, more store visits & calls, and better conversion rates from nearby customers.',
      deliverables:
        'GMB setup & optimisation, citation audit + fixes, local keyword map, local landing pages, review acquisition playbook.',
      timeline: '4–12 weeks',
    },
    {
      title: 'E-Commerce SEO',
      slug: 'e-commerce-seo',
      short: 'Generate revenue with your E-Commerce business',
      content:
        'E-commerce SEO improves product discoverability, indexation, and conversion — from category pages down to product schema and structured data.',
      problem: 'Product pages not indexed or converting; organic shopping traffic is weak or irrelevant.',
      what:
        'We audit crawlability, fix product/category structure, implement product schema, optimize faceted navigation, and push conversion-led content changes.',
      benefits:
        'Greater organic transactions, improved AOV, better product visibility in search and shopping surfaces.',
      deliverables:
        'Site architecture plan, product & breadcrumb schema, canonical/facet strategy, product content briefs, tracking setup.',
      timeline: '3–6 months',
    },
    {
      title: 'Technical SEO',
      slug: 'technical-seo',
      short: 'Fix each and every technical issue of your website',
      content:
        'Technical SEO is the foundation — faster pages, proper indexability, correct canonicalization and a healthy crawl budget.',
      problem:
        'Crawl issues, slow pages, poor indexability, JavaScript rendering problems or incorrect canonical signals.',
      what:
        'We run a full technical crawl & log analysis, prioritize fixes, implement performance improvements, and advise on server/CDN and deployment best-practices.',
      benefits:
        'Improved crawl coverage, faster load times, and a stable technical foundation for content and link work to succeed.',
      deliverables:
        'Technical audit, prioritized fixes list, Core Web Vitals action plan, Lighthouse/CrUX evidence, deployment checklist.',
      timeline: '4–12 weeks',
    },
    {
      title: 'On-Page SEO',
      slug: 'on-page-seo',
      short: 'Optimize every textual and visual aspect of your webpage',
      content:
        'On-page SEO ensures each page matches user intent and search signals — metadata, headings, images, schema and internal linking.',
      problem:
        'Pages lack ranking signals, poor content hierarchy, thin content or inconsistent internal linking.',
      what:
        'We create intent-driven content edits, title/meta rewrites, heading structure improvements, image optimization and internal linking maps.',
      benefits:
        'Higher relevance for target keywords, better dwell time, and improved organic conversion metrics.',
      deliverables:
        'Page-by-page content briefs, updated meta & heading tags, optimized images, internal linking plan and A/B suggestions.',
      timeline: '2–8 weeks',
    },
    {
      title: 'SEO Content Marketing',
      slug: 'seo-content-marketing',
      short: 'Generate content that ranks by considering intent of the user',
      content:
        'Content marketing aligned to SEO builds authority and funnels users through the buying journey — from awareness to conversion.',
      problem:
        'Content that doesn’t match user intent, fails to rank, or doesn’t convert visitors into leads/customers.',
      what:
        'We map keyword intent, build editorial calendars, produce conversion-focused long-form content and distribute it using organic PR and outreach.',
      benefits:
        'Sustained organic growth, stronger topical authority, and content that brings qualified leads.',
      deliverables:
        'Keyword intent map, editorial calendar, content briefs, published assets, and performance reports.',
      timeline: 'Ongoing (first wins in 8–12 weeks)',
    },
    {
      title: 'Link Building',
      slug: 'link-building',
      short: 'Develop your brand’s authority with ethical practices',
      content:
        'Quality backlinks remain a major ranking signal. We focus on high-signal placements and digital PR that drives measurable authority gains.',
      problem: 'Low domain authority and weak referral signals for competitive keywords.',
      what:
        'We execute outreach campaigns, create linkable assets, secure editorial placements and partnerships through white-hat tactics.',
      benefits:
        'Stronger domain authority, improved rankings for competitive terms, and referral traffic from relevant sources.',
      deliverables:
        'Backlink acquisition strategy, outreach assets, monthly placements report, link quality & anchor analysis.',
      timeline: 'Ongoing (monthly retainers recommended)',
    },
    {
      title: 'Generative Search Engines SEO',
      slug: 'generative-search-engines-seo',
      short: 'Appear in every generative search engine',
      content:
        'Generative/AI-powered surfaces require concise, authoritative answers, strong citations and structured content to be surfaced as responses.',
      problem:
        'Missing presence in LLM-driven and AI-generated search results (snippets, answers), losing share of voice.',
      what:
        'We optimize content for direct answers, build citation-ready pages, include structured Q&A/HowTo schema and design summary blocks for AI consumption.',
      benefits:
        'Higher visibility in AI-powered answer surfaces, more branded impressions and referral traffic back to your site.',
      deliverables:
        'Answer-focused content, JSON-LD Q&A/HowTo schema, summary blocks, testing reports across generative engines.',
      timeline: '4–16 weeks',
    },
  ]

  return {
    props: { services },
  }
}
