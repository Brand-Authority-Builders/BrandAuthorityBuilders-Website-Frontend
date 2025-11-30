import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

export default function About() {
  return (
    <div>
      <SEO title="About — Brand Authority Builders" />
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold">About Us</h1>
        <p className="mt-4 text-gray-600">We help US & UK brands scale organic growth with technical SEO, content, and link building. (Add team bios and values here.)</p>

        <section className="mt-8">
          <h3 className="font-semibold">Timezone & Support</h3>
          <p className="text-sm text-gray-600 mt-2">We provide US and UK timezone friendly calls and reporting.</p>
        </section>

      </main>
      <Footer />
    </div>
  )
}
