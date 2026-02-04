// pages/services.jsx
import Head from 'next/head'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight } from "lucide-react"

export default function Services({ services }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Brand Authority Builders — Digital Marketing Services",
    "url": "https://brandauthoritybuilders.com/services",
    "description":
      "Comprehensive digital marketing services including SEO, B2B Lead Generation, Website Optimization, Data as a Service, and LinkedIn Contact-Intelligence solutions that drive growth and build brand authority.",
    "serviceType": services.map((s) => s.title),
    "provider": {
      "@type": "Organization",
      "name": "Brand Authority Builders",
      "url": "https://brandauthoritybuilders.com",
    },
  }

  // Categorize services
  const digitalServices = services.filter(s => 
    ['seo-service', 'website-optimization'].includes(s.slug)
  )
  const growthServices = services.filter(s => 
    ['b2b-lead-generation', 'daas', 'linkedin-extension'].includes(s.slug)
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

      <CardFooter className="pt-4 border-t">
        <Button
          asChild
          className="w-full bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
        >
          <a href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" target="_blank" rel="noopener noreferrer">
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

      <SEO title="Services — Brand Authority Builders" />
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
            Comprehensive solutions to build your brand authority, drive growth, and achieve lasting digital success.
          </p>
        </header>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-0 h-auto sm:h-9 mb-8">
            <TabsTrigger value="all" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">All Services</span>
              <span className="sm:hidden">All</span>
            </TabsTrigger>
            <TabsTrigger value="digital" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Digital Presence</span>
              <span className="sm:hidden">Digital</span>
            </TabsTrigger>
            <TabsTrigger value="growth" className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Growth & Engagement</span>
              <span className="sm:hidden">Growth</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {services.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="digital" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {digitalServices.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="growth" className="space-y-6">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
              {growthServices.map((s) => (
                <ServiceCard key={s.slug} s={s} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-16 border-[var(--brand-red)] bg-gradient-to-br from-white to-gray-50">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Not sure which service you need?</h2>
            <p className="text-gray-600 mb-6">Book a free consultation and we&apos;ll create a custom strategy tailored to your business goals.</p>
            <Button
              asChild
              size="lg"
              className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
            >
              <a href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" target="_blank" rel="noopener noreferrer">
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
      title: 'SEO Service',
      slug: 'seo-service',
      short: 'Advanced SEO solutions for lasting digital authority',
      content:
        'Brand Authority Builders delivers advanced SEO solutions that help brands improve rankings, grow digital authority, and maintain consistent visibility. Our strategies are designed to strengthen your presence across both traditional search engines and AI-powered discovery platforms.',
      problem: 'Brands struggle with inconsistent visibility, declining rankings, and adapting to evolving search algorithms and AI-driven discovery.',
      what:
        'We prioritize long-term authority over quick fixes. By combining strategic insight with technical precision, we help brands stay visible and competitive as search algorithms and user behavior continue to evolve. Our expertise covers Local SEO, E-commerce SEO, SaaS SEO, Technical SEO, and On-Page Optimization. We also focus on Content-Led SEO and high-quality Link Acquisition to build relevance, trust, and sustained search performance.',
      benefits:
        'Improved rankings, stronger digital authority, consistent visibility across search platforms, and preparation for AI-driven results and conversational search.',
      deliverables:
        'Comprehensive SEO strategy, technical audits, on-page optimization, content strategy, link acquisition plan, Generative Search Optimization, and performance tracking aligned with business objectives.',
      timeline: '3-6 months',
    },
    {
      title: 'B2B Lead Generation & GTM Enablement',
      slug: 'b2b-lead-generation',
      short: 'Data-driven solutions to scale your pipeline',
      content:
        'Brand Authority Builders provides data-driven B2B lead generation solutions designed to scale pipeline and accelerate customer acquisition. Our approach focuses on connecting revenue teams with the right decision-makers at the right time.',
      problem: 'Revenue teams struggle to convert data into meetings and revenue due to poor targeting, weak messaging, and fragmented go-to-market execution. This results in inefficient outreach, low conversion rates, and slow pipeline growth.',
      what:
        'We combine high-intent data with go-to-market strategy and execution to help teams reach buyers at the moment intent is highest. This is not just lead generation—it\'s pipeline engineering. From market entry to expansion, we align data, messaging, and execution to drive measurable growth.',
      benefits:
        'A scaled and predictable pipeline, higher conversion rates, faster deal velocity, and stronger alignment between sales and marketing teams.',
      deliverables:
        'Qualified B2B leads, high-intent targeting strategy, GTM strategy and playbooks, multichannel campaign execution, performance tracking, and ongoing optimization.',
      timeline: '4-8 weeks',
    },
    {
      title: 'Website Optimization',
      slug: 'website-optimization',
      short: 'User-focused design that drives conversions',
      content:
        'Brand Authority Builders provides advanced website optimization rooted in deep user research and modern web technologies. We focus on creating digital experiences that align with how real users think, navigate, and make decisions online.',
      problem: 'Websites fail to convert visitors due to poor usability, slow performance, unclear navigation, and experiences that don\'t align with user behavior.',
      what:
        'Our approach transforms user behavior data into intuitive UI/UX design that improves clarity, usability, and conversion paths. Every design decision is intentional, ensuring visitors can easily find value and take action. We enhance both new and existing websites by optimizing structure, performance, and responsiveness across devices. This ensures faster load times, smoother interactions, and a consistent experience that supports business goals.',
      benefits:
        'Higher engagement, stronger retention, improved lead generation and conversion, faster load times, and seamless cross-device experiences.',
      deliverables:
        'User research insights, UI/UX design improvements, performance optimization, responsive design implementation, and conversion path analysis.',
      timeline: '6-12 weeks',
    },
    {
      title: 'Data as a Service (High-Intent Data)',
      slug: 'daas',
      short: 'Accurate, real-time data to power revenue teams',
      content:
        'Brand Authority Builders provides high-intent Data as a Service designed to help revenue teams identify and prioritize buyers who are actively in-market. Our data solutions enable smarter targeting, better personalization, and faster pipeline movement across outbound, inbound, and ABM motions.',
      problem: 'Most revenue teams rely on static, outdated, or low-signal datasets that fail to reflect real buying intent. This leads to wasted outreach, low engagement, and missed revenue opportunities.',
      what:
        'We deliver continuously refreshed, high-quality B2B data enriched with firmographic, technographic, and behavioral intent signals. By identifying who is ready to buy and why, we help teams focus their efforts on the accounts and contacts most likely to convert.',
      benefits:
        'Improved connect and reply rates, reduced data decay, faster prospect qualification, and better prioritization of sales efforts with actionable intent insights.',
      deliverables:
        'High-intent prospect and account datasets, enriched contact intelligence, ICP-aligned segmentation, custom scoring models, and ongoing data refresh and quality monitoring.',
      timeline: 'Ongoing',
    },
    {
      title: 'LinkedIn Contact-Intelligence Chrome Extension',
      slug: 'linkedin-extension',
      short: 'Smarter prospecting inside LinkedIn',
      content:
        'Brand Authority Builders offers a proprietary LinkedIn contact-intelligence Chrome extension that helps sales and growth teams prospect more efficiently without leaving their workflow. The extension is designed to surface critical data exactly where prospecting happens.',
      problem: 'Sales teams waste valuable time manually researching profiles, guessing buyer intent, and switching between multiple tools. This slows down outreach and limits personalization.',
      what:
        'We built a Chrome extension that delivers verified contact data, buying signals, and account insights in real time directly inside LinkedIn. This allows teams to identify decision-makers, enrich profiles instantly, and act on intent without friction.',
      benefits:
        'Faster prospecting, improved personalization, higher response rates, and zero disruption to existing workflows.',
      deliverables:
        'A free-to-start Chrome extension, verified contact and account intelligence, real-time data overlays, CRM export functionality, and optional upgrades to high-intent datasets.',
      timeline: 'Immediate',
    },
  ]

  return {
    props: { services },
  }
}
