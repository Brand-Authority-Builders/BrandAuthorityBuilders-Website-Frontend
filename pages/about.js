import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Users, Target, TrendingUp, Globe, Award, Clock, Search, BarChart, Rocket, Monitor, Share2, Database, CheckCircle2 } from "lucide-react"
import Link from 'next/link'

export default function About() {
  const services = [
    {
      icon: Search,
      title: "Search Engine Optimization (SEO)",
      description: "Including Generative Search Optimization for AI-driven platforms"
    },
    {
      icon: BarChart,
      title: "B2B Lead Generation",
      description: "Powered by Data as a Service (DaaS) and high-intent audience data"
    },
    {
      icon: Rocket,
      title: "Go-To-Market (GTM) Strategy",
      description: "To accelerate customer acquisition"
    },
    {
      icon: Monitor,
      title: "Website Optimization & UI/UX Design",
      description: "Based on real user behavior"
    },
    {
      icon: Share2,
      title: "Social Media Strategy & Management",
      description: "To build authority and engagement"
    },
    {
      icon: Database,
      title: "Data & Growth Tools",
      description: "Including our LinkedIn contact intelligence Chrome extension"
    }
  ]

  const approach = [
    {
      icon: BarChart,
      title: "Data-led",
      description: "Decisions informed by insights, not assumptions"
    },
    {
      icon: Users,
      title: "User-centric",
      description: "Optimized for how real people discover, engage, and convert"
    },
    {
      icon: Target,
      title: "Technology-driven",
      description: "Leveraging modern tools, AI, and automation"
    },
    {
      icon: TrendingUp,
      title: "Outcome-focused",
      description: "Measured by leads, revenue, and brand authority"
    }
  ]

  const whyUs = [
    "End-to-end digital expertise under one roof",
    "Deep focus on B2B growth and demand generation",
    "Future-ready SEO and AI discovery strategies",
    "Proven frameworks for GTM, lead generation, and conversion optimization",
    "Transparent, measurable, and scalable execution"
  ]

  const stats = [
    { number: "50+", label: "Brands Served" },
    { number: "120%", label: "Avg Traffic Increase" },
    { number: "3.2x", label: "Average ROI" },
    { number: "5+", label: "Years Experience" }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="About — Brand Authority Builders" />
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <Badge 
              variant="secondary" 
              className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
            >
              About Us
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              About Us
            </h1>
            <p className="text-gray-600 mt-6 text-lg leading-relaxed">
              Brand Authority Builders is a growth-focused digital agency helping businesses build authority, generate demand, and convert attention into revenue.
            </p>
            <p className="text-gray-600 mt-4 text-lg leading-relaxed">
              We partner with B2B brands, startups, and growing companies to design and execute digital strategies that are rooted in data, driven by user behavior, and built for long-term impact. From search visibility and AI-driven discovery to lead generation, go-to-market execution, and high-performance digital experiences, we manage every digital touchpoint that influences growth.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <Card key={i} className="text-center border-gray-200 shadow-md">
                  <CardContent className="p-6">
                    <div className="text-3xl md:text-4xl font-bold text-[var(--brand-red)] mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* What We Do Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge 
                variant="secondary" 
                className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
              >
                What We Do
              </Badge>
              <h2 className="text-3xl font-bold mb-4">We help brands grow by aligning strategy, technology, and execution.</h2>
              <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-lg">
                Our services span:
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {services.map((service, i) => {
                const Icon = service.icon
                return (
                  <Card 
                    key={i} 
                    className="group hover:shadow-lg transition-all border-gray-200"
                  >
                    <CardHeader>
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all group-hover:scale-110"
                        style={{
                          background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                        }}
                      >
                        <Icon className="w-6 h-6 text-[var(--brand-red)]" strokeWidth={2} />
                      </div>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="text-center">
              <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                Every solution we deliver is designed to work together — creating a unified growth engine rather than disconnected tactics.
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* How We Work Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge 
                variant="secondary" 
                className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
              >
                How We Work
              </Badge>
              <h2 className="text-3xl font-bold mb-4">We don&apos;t believe in one-size-fits-all marketing.</h2>
              <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-lg">
                Our approach is:
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {approach.map((item, i) => {
                const Icon = item.icon
                return (
                  <Card 
                    key={i} 
                    className="group hover:shadow-lg transition-all border-gray-200"
                  >
                    <CardHeader>
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all group-hover:scale-110"
                        style={{
                          background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                        }}
                      >
                        <Icon className="w-6 h-6 text-[var(--brand-red)]" strokeWidth={2} />
                      </div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="text-center">
              <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                Whether you&apos;re launching a new brand, scaling demand, or refining your digital presence, we tailor strategies to your goals and growth stage.
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* Why Brand Authority Builders Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge 
                variant="secondary" 
                className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
              >
                Why Choose Us
              </Badge>
              <h2 className="text-3xl font-bold mb-4">Why Brand Authority Builders</h2>
            </div>

            <Card className="border-gray-200 shadow-lg">
              <CardContent className="p-8">
                <div className="space-y-4">
                  {whyUs.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[var(--brand-red)] shrink-0 mt-0.5" />
                      <p className="text-lg text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                  <p className="text-xl font-semibold text-gray-900">
                    We don&apos;t just help you get seen — we help you get chosen.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Mission Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To help businesses build lasting digital authority and predictable growth through strategy, data, and meaningful user experiences.
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* Timezone & Support Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6">
            <Card className="border-[var(--brand-red)] shadow-xl">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                    }}
                  >
                    <Clock className="w-8 h-8 text-[var(--brand-red)]" strokeWidth={2} />
                  </div>
                </div>
                <CardTitle className="text-2xl">Timezone & Support</CardTitle>
                <CardDescription className="text-base mt-3">
                  We provide US and UK timezone friendly calls and reporting. Our global team ensures 
                  you get timely responses and support when you need it most.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                    <Award className="w-5 h-5 text-[var(--brand-red)] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-sm mb-1">Expert Team</div>
                      <div className="text-sm text-gray-600">Certified professionals with 5+ years experience</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                    <Globe className="w-5 h-5 text-[var(--brand-red)] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-sm mb-1">Global Coverage</div>
                      <div className="text-sm text-gray-600">Teams across US, UK, and Europe timezones</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <Card className="relative overflow-hidden border-0 shadow-2xl">
              <div 
                className="absolute inset-0 bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ff7a7a]"
                aria-hidden
              />
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden />
              
              <CardContent className="relative p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Let&apos;s Build Authority Together
                </h2>
                <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                  If you&apos;re ready to strengthen your digital presence, generate high-quality leads, and scale with confidence, Brand Authority Builders is your growth partner.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg"
                  >
                    <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
                      Get Started
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link href="/services">
                      View Services
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
