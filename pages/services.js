// pages/services.jsx
import Head from 'next/head'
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
    "name": "Brand Authority Builders — Digital Marketing Services",
    "url": "https://yourdomain.com/services",
    "description":
      "Comprehensive digital marketing services including SEO, B2B Lead Generation, Website Optimization, and Social Media solutions that drive growth and build brand authority.",
    "serviceType": services.map((s) => s.title),
    "provider": {
      "@type": "Organization",
      "name": "Brand Authority Builders",
      "url": "https://yourdomain.com",
    },
  }

  // Categorize services
  const digitalServices = services.filter(s => 
    ['seo-service', 'website-optimization'].includes(s.slug)
  )
  const growthServices = services.filter(s => 
    ['b2b-lead-generation', 'social-media'].includes(s.slug)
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

      <CardFooter className="pt-4 border-t">
        <Button
          asChild
          className="w-full bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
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
      title: 'B2B Lead Generation',
      slug: 'b2b-lead-generation',
      short: 'Data-driven solutions to scale your pipeline',
      content:
        'Brand Authority Builders provides data-driven B2B lead generation solutions designed to scale pipeline and accelerate customer acquisition. Our approach focuses on connecting revenue teams with the right decision-makers at the right time.',
      problem: 'Revenue teams struggle to identify high-intent prospects, resulting in inefficient outreach, low conversion rates, and slow pipeline growth.',
      what:
        'We leverage high-quality data and advanced targeting to identify high-intent audiences that are most likely to convert. This ensures outreach efforts are efficient, relevant, and aligned with real buying signals. Our capabilities include Data as a Service and go-to-market strategy support that helps teams move faster with confidence. From market entry to expansion, we align data, messaging, and execution to drive measurable growth.',
      benefits:
        'Scaled pipeline, accelerated customer acquisition, efficient and relevant outreach, and improved deal velocity with actionable insights.',
      deliverables:
        'High-quality prospect data, advanced targeting strategy, go-to-market support, proprietary LinkedIn contact-intelligence Chrome extension (free to start), and performance tracking.',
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
      title: 'Social Media',
      slug: 'social-media',
      short: 'End-to-end solutions for brand growth',
      content:
        'Brand Authority Builders provides end-to-end social media solutions designed to strengthen brand positioning and accelerate audience growth. We help brands build a consistent, credible presence across social platforms that aligns with their broader marketing objectives.',
      problem: 'Brands struggle with inconsistent messaging, low engagement, and social media efforts that don\'t contribute to business growth or revenue.',
      what:
        'Our strategies blend creative execution with data-driven planning to ensure content resonates with the right audiences. By leveraging analytics and behavioral insights, we optimize messaging, timing, and formats to maximize engagement and relevance. We manage the full social media lifecycle, from content strategy and production to publishing and performance tracking. This ensures every post contributes to brand trust, visibility, and long-term community growth.',
      benefits:
        'Strengthened brand positioning, accelerated audience growth, maximized engagement and relevance, and social media that supports demand generation, loyalty, and revenue growth.',
      deliverables:
        'Content strategy and calendar, creative production, publishing and scheduling, performance tracking and analytics, and ongoing optimization based on audience behavior.',
      timeline: 'Ongoing',
    },
  ]

  return {
    props: { services },
  }
}
