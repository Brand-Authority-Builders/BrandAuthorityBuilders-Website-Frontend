// pages/case-studies.jsx
import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Calendar, TrendingUp, FileText } from "lucide-react"

export default function CaseStudies() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Case Studies — Brand Authority Builders",
    "description": "Case studies: Delice Recipes and NeoTires — problems, actions, and results."
  }

  const deliceImg = '/images/case-delice-gsc.png'
  const neotiresImg = '/images/case-neotires-gsc.png'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <SEO title="Case Studies — Brand Authority Builders" />
      <Header />

      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="bg-gradient-to-br from-[#0b1220] via-[#1a1f35] to-[#111827] py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <Badge 
              variant="secondary" 
              className="mb-4 bg-white/10 text-white border-white/20"
            >
              <FileText className="w-3 h-3 mr-1" />
              Case Studies
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Real SEO outcomes, clear playbooks
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Problems → What we did → Results. Below are Delice Recipes & NeoTires.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100"
              >
                <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book a Call
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white"
              >
                <a href="/assets/Delice_Recipes_and_NeoTires.pdf">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">

        {/* ========== DELICE RECIPES ========== */}
        <Card className="mb-12 overflow-hidden shadow-xl border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-12">

            {/* Image */}
            <figure className="md:col-span-6 p-6 bg-gray-50 flex items-center justify-center">
              <img
                src={deliceImg}
                alt="Delice Recipes Google Search Console Case Study"
                className="w-full h-72 object-contain rounded-lg border"
              />
            </figure>

            {/* Content */}
            <div className="md:col-span-6 p-6 md:p-8">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-2xl">Delice Recipes</CardTitle>
                  <Badge className="bg-[var(--brand-red)]">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Success
                  </Badge>
                </div>
                <CardDescription className="text-base">
                  Recipe publisher hit by the March 2024 update. We rebuilt topical structure, fixed technical issues, and guided editorial workflows.
                </CardDescription>
              </CardHeader>

              {/* badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="outline" className="border-red-300 text-red-600">Topical Map</Badge>
                <Badge variant="outline" className="border-blue-300 text-blue-600">Technical Fixes</Badge>
                <Badge variant="outline" className="border-indigo-300 text-indigo-600">Content Briefs</Badge>
              </div>

              {/* Problems + Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Problems</h4>
                  <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm">
                    <li>Hit by March 2024 update</li>
                    <li>Random publishing without topical focus</li>
                    <li>Low-value indexable pages (feeds, tags)</li>
                    <li>Poor Core Web Vitals & regressions</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">What we did</h4>
                  <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm">
                    <li>Built comprehensive topical map</li>
                    <li>Delivered content rewrites & briefs</li>
                    <li>Fixed indexing + crawl waste issues</li>
                    <li>Improved performance & CWV signals</li>
                  </ul>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Results */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Results</h4>
                <div className="grid grid-cols-3 gap-3">
                  <Card className="text-center border-green-200 bg-green-50/50">
                    <CardContent className="p-3">
                      <div className="text-lg font-bold text-green-600">Recovery</div>
                      <div className="text-xs text-gray-600 mt-1">After topical map</div>
                    </CardContent>
                  </Card>

                  <Card className="text-center border-yellow-200 bg-yellow-50/50">
                    <CardContent className="p-3">
                      <div className="text-lg font-bold text-yellow-600">Dip</div>
                      <div className="text-xs text-gray-600 mt-1">Due to editorial drift</div>
                    </CardContent>
                  </Card>

                  <Card className="text-center border-blue-200 bg-blue-50/50">
                    <CardContent className="p-3">
                      <div className="text-lg font-bold text-blue-600">Rebound</div>
                      <div className="text-xs text-gray-600 mt-1">After trending-focus</div>
                    </CardContent>
                  </Card>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                  Full annotated GSC charts available in PDF.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* ========== NEOTIRES ========== */}
        <Card className="mb-12 overflow-hidden shadow-xl border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-12">

            {/* Image */}
            <figure className="md:col-span-6 p-6 bg-gray-50 flex items-center justify-center">
              <img
                src={neotiresImg}
                alt="NeoTires Google Search Console Case Study"
                className="w-full h-72 object-contain rounded-lg border"
              />
            </figure>

            {/* Content */}
            <div className="md:col-span-6 p-6 md:p-8">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-2xl">NeoTires</CardTitle>
                  <Badge className="bg-[var(--brand-red)]">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    2× Growth
                  </Badge>
                </div>
                <CardDescription className="text-base">
                  Automotive brand. We implemented topical structure + author training + technical hygiene. Traffic doubled.
                </CardDescription>
              </CardHeader>

              {/* badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="outline" className="border-blue-300 text-blue-600">Topical Map</Badge>
                <Badge variant="outline" className="border-indigo-300 text-indigo-600">Author Training</Badge>
                <Badge variant="outline" className="border-green-300 text-green-600">Technical Audit</Badge>
              </div>

              {/* What we did */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Implementation</h4>
                  <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm">
                    <li>Topical map for categories</li>
                    <li>Author content training</li>
                    <li>Content consolidation</li>
                    <li>Technical fixes</li>
                    <li>Authority-building</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Results</h4>
                  <ul className="text-gray-700 space-y-2 text-sm">
                    <li><strong>Traffic:</strong> ~2× increase</li>
                    <li><strong>CTR improved</strong> on key categories</li>
                    <li><strong>Better processes</strong> via briefs</li>
                  </ul>
                </div>
              </div>

              <Separator className="my-4" />

              <p className="text-sm text-gray-600">
                Full annotated GSC charts available in PDF.
              </p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <Card className="relative overflow-hidden border-0 shadow-2xl">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ff7a7a]"
            aria-hidden
          />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden />
          
          <CardContent className="relative p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Want results like these?
            </h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Book a free consultation and we&apos;ll create a custom SEO strategy for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg"
              >
                <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Free Consultation
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/services">
                  View Services
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

      </main>

      <Footer />
    </div>
  )
}
