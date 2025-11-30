import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

export default function CaseStudies() {
  return (
    <div>
      <SEO title="Case Studies — Brand Authority Builders" />
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold">Case Studies / Results</h1>
        <p className="text-gray-600 mt-2">Add before/after screenshots, traffic growth graphs, and conversion uplift details here.</p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="border rounded p-4">Case Study 1 placeholder</div>
          <div className="border rounded p-4">Case Study 2 placeholder</div>
        </div>

      </main>
      <Footer />
    </div>
  )
}
