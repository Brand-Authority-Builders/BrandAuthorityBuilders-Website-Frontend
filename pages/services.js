// pages/services.jsx
import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, ArrowRight } from "lucide-react"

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

  // Categorize services
  const technicalServices = services.filter(s => 
    ['technical-seo', 'on-page-seo'].includes(s.slug)
  )
  const strategicServices = services.filter(s => 
    ['local-seo', 'e-commerce-seo', 'seo-content-marketing', 'generative-search-engines-seo'].includes(s.slug)
  )
  const authorityServices = services.filter(s => 
    ['link-building'].includes(s.slug)
  )

  const ServiceCard = ({ s }) => (
    <Card
      className="group relative overflow-hidden transition-all hover:shadow-xl border-gray-200 hover:border-[var(--brand-red)]/30"
      itemScope
      itemType="https://schema.org/Service"
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, rgba(255,88,88,0.12) 0%, rgba(99,102,241,0.06) 100%)",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="text-[var(--brand-red)]"
            >
              <path
                d="M3 13h4v7H3zM10 3h4v17h-4zM17 8h4v12h-4z"
                fill="currentColor"
              />
            </svg>
          </div>
          <Badge 
            variant="outline" 
            className="text-xs border-[var(--brand-red)] text-[var(--brand-red)]"
          >
            <Clock className="w-3 h-3 mr-1" />
            {s.timeline}
          </Badge>
        </div>
        <CardTitle className="text-xl font-semibold">
          {s.title}
        </CardTitle>
        <CardDescription className="text-sm">
          {s.short}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        {s.content && (
          <p className="text-sm text-gray-700 leading-relaxed">{s.content}</p>
        )}

        <div className="space-y-3 text-sm">
          <div>
            <dt className="font-semibold text-gray-900 mb-1">Problem</dt>
            <dd className="text-gray-600">{s.problem}</dd>
          </div>

          <div>
            <dt className="font-semibold text-gray-900 mb-1">What we do</dt>
            <dd className="text-gray-600">{s.what}</dd>
          </div>

          <div>
            <dt className="font-semibold text-gray-900 mb-1">Benefits</dt>
            <dd className="text-gray-600">{s.benefits}</dd>
          </div>

          <div>
            <dt className="font-semibold text-gray-900 mb-1">Deliverables</dt>
            <dd className="text-gray-600">{s.deliverables}</dd>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-3 pt-4 border-t">
        <Button
          asChild
          className="flex-1 bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
        >
          <Link href={`/services/${s.slug}`}>
            Learn more
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className="flex-1"
        >
          <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
        </Button>
      </CardFooter>

      {/* Decorative gradient accent */}
      <div
        className="absolute left-0 right-0 bottom-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: "linear-gradient(90deg, var(--brand-red), var(--accent-gold), var(--accent-blue))",
        }}
        aria-hidden
      />
    </Card>
  )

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
        <header className="mb-12 text-center">
          <Badge 
            variant="secondary" 
            className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
          >
            Our Services
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Each service is structured as: Problem → What we do → Benefits → Deliverables → Timeline.
          </p>
        </header>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="all">All Services</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
            <TabsTrigger value="strategic">Strategic</TabsTrigger>
            <TabsTrigger value="authority">Authority</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {technicalServices.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="strategic" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {strategicServices.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="authority" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {authorityServices.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-16 border-[var(--brand-red)] bg-gradient-to-br from-white to-gray-50">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Not sure which service you need?</h2>
            <p className="text-gray-600 mb-6">Book a free consultation and we&apos;ll create a custom SEO strategy for your business.</p>
            <Button
              asChild
              size="lg"
              className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
            >
              <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
                Book Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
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
        'Local SEO focuses on making your business the obvious choice for customers near you - maps, local packs, and on-site signals that convert searchers into visitors.',
      problem: 'Poor local visibility and low inbound footfall or calls despite having a physical location.',
      what:
        'We optimize Google Business Profile, implement local schema, build high-quality citations, and produce location-specific content and review strategies.',
      benefits:
        'Higher visibility in local packs, more store visits and calls, and better conversion rates from nearby customers.',
      deliverables:
        'GMB setup and optimisation, citation audit plus fixes, local keyword map, local landing pages, review acquisition playbook.',
      timeline: '4-12 weeks',
    },
    {
      title: 'E-Commerce SEO',
      slug: 'e-commerce-seo',
      short: 'Generate revenue with your E-Commerce business',
      content:
        'E-commerce SEO improves product discoverability, indexation, and conversion - from category pages down to product schema and structured data.',
      problem: 'Product pages not indexed or converting; organic shopping traffic is weak or irrelevant.',
      what:
        'We audit crawlability, fix product/category structure, implement product schema, optimize faceted navigation, and push conversion-led content changes.',
      benefits:
        'Greater organic transactions, improved AOV, better product visibility in search and shopping surfaces.',
      deliverables:
        'Site architecture plan, product and breadcrumb schema, canonical/facet strategy, product content briefs, tracking setup.',
      timeline: '3-6 months',
    },
    {
      title: 'Technical SEO',
      slug: 'technical-seo',
      short: 'Fix each and every technical issue of your website',
      content:
        'Technical SEO is the foundation - faster pages, proper indexability, correct canonicalization and a healthy crawl budget.',
      problem:
        'Crawl issues, slow pages, poor indexability, JavaScript rendering problems or incorrect canonical signals.',
      what:
        'We run a full technical crawl and log analysis, prioritize fixes, implement performance improvements, and advise on server/CDN and deployment best-practices.',
      benefits:
        'Improved crawl coverage, faster load times, and a stable technical foundation for content and link work to succeed.',
      deliverables:
        'Technical audit, prioritized fixes list, Core Web Vitals action plan, Lighthouse/CrUX evidence, deployment checklist.',
      timeline: '4-12 weeks',
    },
    {
      title: 'On-Page SEO',
      slug: 'on-page-seo',
      short: 'Optimize every textual and visual aspect of your webpage',
      content:
        'On-page SEO ensures each page matches user intent and search signals - metadata, headings, images, schema and internal linking.',
      problem:
        'Pages lack ranking signals, poor content hierarchy, thin content or inconsistent internal linking.',
      what:
        'We create intent-driven content edits, title/meta rewrites, heading structure improvements, image optimization and internal linking maps.',
      benefits:
        'Higher relevance for target keywords, better dwell time, and improved organic conversion metrics.',
      deliverables:
        'Page-by-page content briefs, updated meta and heading tags, optimized images, internal linking plan and A/B suggestions.',
      timeline: '2-8 weeks',
    },
    {
      title: 'SEO Content Marketing',
      slug: 'seo-content-marketing',
      short: 'Generate content that ranks by considering intent of the user',
      content:
        'Content marketing aligned to SEO builds authority and funnels users through the buying journey - from awareness to conversion.',
      problem:
        'Content that does not match user intent, fails to rank, or does not convert visitors into leads/customers.',
      what:
        'We map keyword intent, build editorial calendars, produce conversion-focused long-form content and distribute it using organic PR and outreach.',
      benefits:
        'Sustained organic growth, stronger topical authority, and content that brings qualified leads.',
      deliverables:
        'Keyword intent map, editorial calendar, content briefs, published assets, and performance reports.',
      timeline: 'Ongoing (first wins in 8-12 weeks)',
    },
    {
      title: 'Link Building',
      slug: 'link-building',
      short: 'Develop your brand\'s authority with ethical practices',
      content:
        'Quality backlinks remain a major ranking signal. We focus on high-signal placements and digital PR that drives measurable authority gains.',
      problem: 'Low domain authority and weak referral signals for competitive keywords.',
      what:
        'We execute outreach campaigns, create linkable assets, secure editorial placements and partnerships through white-hat tactics.',
      benefits:
        'Stronger domain authority, improved rankings for competitive terms, and referral traffic from relevant sources.',
      deliverables:
        'Backlink acquisition strategy, outreach assets, monthly placements report, link quality and anchor analysis.',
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
      timeline: '4-16 weeks',
    },
  ]

  return {
    props: { services },
  }
}
