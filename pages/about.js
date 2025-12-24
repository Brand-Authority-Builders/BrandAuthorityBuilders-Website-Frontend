import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Users, Target, TrendingUp, Globe, Award, Clock } from "lucide-react"
import Link from 'next/link'

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description: "We focus on measurable outcomes that directly impact your bottom line."
    },
    {
      icon: Users,
      title: "Client-First",
      description: "Your success is our success. We build long-term partnerships, not just projects."
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      description: "We stay ahead of algorithm updates and industry trends to keep you competitive."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Supporting US & UK brands with timezone-aligned teams and local expertise."
    }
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
              We help US & UK brands scale organic growth with technical SEO, content, and link building. 
              Our mission is to deliver transparent, ROI-focused SEO strategies that drive predictable revenue growth.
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

        {/* Mission Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower brands with data-driven SEO strategies that deliver measurable, 
                sustainable growth. We believe in transparency, ethical practices, and building 
                long-term partnerships with our clients.
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* Values Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge 
                variant="secondary" 
                className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
              >
                Our Values
              </Badge>
              <h2 className="text-3xl font-bold">What Drives Us</h2>
              <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                These core values guide every decision we make and every strategy we implement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, i) => {
                const Icon = value.icon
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
                      <CardTitle className="text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {value.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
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
                      <div className="text-sm text-gray-600">Certified SEO professionals with 5+ years experience</div>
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
                  Ready to work with us?
                </h2>
                <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                  Let's discuss how we can help you achieve your SEO goals and drive predictable organic growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg"
                  >
                    <Link href="/contact">
                      Get Started
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/40 text-white hover:bg-white/10 hover:text-white"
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
