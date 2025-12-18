// pages/case-studies.jsx
import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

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
        <div className="bg-gradient-to-br from-[#0b1220] to-[#111827] py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Case Studies — Real SEO outcomes, clear playbooks
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Problems → What we did → Results. Below are Delice Recipes & NeoTires.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <Link href="/contact" className="inline-block px-5 py-3 rounded-full bg-white text-[#0b1220] font-semibold shadow">
                Book a Call
              </Link>
              <a href="/assets/Delice_Recipes_and_NeoTires.pdf" className="inline-block px-5 py-3 rounded-full border border-white/20 text-white/90">
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">

        {/* ========== DELICE RECIPES ========== */}
        <article className="mb-12 bg-white rounded-2xl shadow-sm border overflow-hidden">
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

              <h3 className="text-xl font-bold">Delice Recipes</h3>
              <p className="mt-2 text-gray-600">
                Recipe publisher hit by the March 2024 update. We rebuilt topical structure, fixed technical issues, and guided editorial workflows.
              </p>

              {/* badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="px-3 py-1 rounded-full text-xs bg-red-50 text-red-600 border">Topical Map</span>
                <span className="px-3 py-1 rounded-full text-xs bg-blue-50 text-blue-600 border">Technical Fixes</span>
                <span className="px-3 py-1 rounded-full text-xs bg-indigo-50 text-indigo-600 border">Content Briefs</span>
              </div>

              {/* Problems + Actions */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div>
                  <h4 className="font-semibold text-gray-800">Problems</h4>
                  <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-2">
                    <li>Hit by March 2024 update</li>
                    <li>Random publishing without topical focus</li>
                    <li>Low-value indexable pages (feeds, tags)</li>
                    <li>Poor Core Web Vitals & regressions</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800">What we did</h4>
                  <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-2">
                    <li>Built comprehensive topical map</li>
                    <li>Delivered content rewrites & briefs</li>
                    <li>Fixed indexing + crawl waste issues</li>
                    <li>Improved performance & CWV signals</li>
                  </ul>
                </div>
              </div>

              {/* Results */}
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800">Results</h4>

                <div className="mt-3 grid grid-cols-3 gap-3">
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-green-600">Recovery</div>
                    <div className="text-xs text-gray-600 mt-1">After topical map</div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-yellow-600">Dip</div>
                    <div className="text-xs text-gray-600 mt-1">Due to editorial drift</div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-blue-600">Rebound</div>
                    <div className="text-xs text-gray-600 mt-1">After trending-focus</div>
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                  Full annotated GSC charts available in PDF.
                </p>
              </div>

            </div>
          </div>
        </article>

        {/* ========== NEOTIRES ========== */}
        <article className="mb-12 bg-white rounded-2xl shadow-sm border overflow-hidden">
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

              <h3 className="text-xl font-bold">NeoTires</h3>
              <p className="mt-2 text-gray-600">
                Automotive brand. We implemented topical structure + author training + technical hygiene. Traffic doubled.
              </p>

              {/* badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="px-3 py-1 rounded-full text-xs bg-blue-50 text-blue-600 border">Topical Map</span>
                <span className="px-3 py-1 rounded-full text-xs bg-indigo-50 text-indigo-600 border">Author Training</span>
                <span className="px-3 py-1 rounded-full text-xs bg-green-50 text-green-600 border">Technical Audit</span>
              </div>

              {/* What we did */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div>
                  <h4 className="font-semibold text-gray-800">Implementation</h4>
                  <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-2">
                    <li>Topical map for categories</li>
                    <li>Author content training</li>
                    <li>Content consolidation</li>
                    <li>Technical fixes</li>
                    <li>Authority-building</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800">Results</h4>
                  <ul className="mt-3 text-gray-700 space-y-2">
                    <li><strong>Traffic:</strong> ~2× increase</li>
                    <li><strong>CTR improved</strong> on key categories</li>
                    <li><strong>Better processes</strong> via briefs</li>
                  </ul>
                </div>

              </div>

              <p className="mt-3 text-sm text-gray-600">Full annotated GSC charts available in PDF.</p>

            </div>
          </div>
        </article>

      </main>

      <Footer />
    </div>
  )
}
