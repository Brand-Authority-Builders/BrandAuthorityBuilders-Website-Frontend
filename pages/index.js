import Header from '../components/Header'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import Testimonial from '../components/Testimonial'
import LogoStrip from '../components/LogoStrip'
import Link from 'next/link'

export default function Home({ heroData, services }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="SEO Agency for US & UK Brands" description="Rank higher, grow traffic, and get predictable revenue." />
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">SEO Agency for US &amp; UK Brands</h1>
            <p className="mt-4 text-gray-700">Rank higher, grow traffic, and get predictable revenue. We specialize in Technical SEO, Content + AEO optimization, and ROI-first link building.</p>

            <div className="mt-6 flex gap-4">
              <Link href="/contact" className="px-5 py-3 rounded-md bg-[var(--brand-red)] text-white">Book a Strategy Call</Link>
              <Link href="#case-studies" className="px-5 py-3 rounded-md border">View Case Studies</Link>
            </div>

            <div className="mt-8">
              <LogoStrip />
            </div>

          </div>

          <div>
            <div className="p-6 rounded-lg bg-slate-50 border">
              <h4 className="font-semibold">Free Offer</h4>
              <p className="text-sm text-gray-600 mt-2">Get a Free SEO Plan Within 48 Hours</p>
              <div className="mt-4">
                <Link href="/contact" className="inline-block px-4 py-2 rounded bg-white border">Get Free Plan</Link>
              </div>
            </div>

            <div className="mt-6">
              <Testimonial quote="Traffic doubled in 90 days and our revenue grew 30%." name="Alex" role="Head of Growth" company="RetailCo" />
            </div>
          </div>
        </section>

        {/* Services Snapshot */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Services Snapshot</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {services.map((s, i) => (
              <ServiceCard key={i} title={s.title} desc={s.short} bullets={s.bullets} />
            ))}
          </div>
        </section>

        {/* Case Studies teaser */}
        <section id="case-studies" className="mt-12">
          <h2 className="text-2xl font-semibold">Case Studies / Results</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="p-4 border rounded">Traffic growth screenshot placeholder</div>
            <div className="p-4 border rounded">Conversion increases placeholder</div>
            <div className="p-4 border rounded">Before/after placeholder</div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="mt-12 bg-white p-8 rounded shadow">
          <h3 className="text-xl font-semibold">Why Choose Us</h3>
          <ul className="mt-4 space-y-2">
            <li>US/UK timezone support</li>
            <li>Transparent reporting</li>
            <li>Technical + content expertise</li>
            <li>ROI-first execution</li>
          </ul>
        </section>

      </main>

      <Footer />
    </div>
  )
}

export async function getServerSideProps() {
  const heroData = { headline: 'SEO Agency for US & UK Brands' }
  const services = [
    { title: 'SEO', short: 'Full-funnel SEO strategy', bullets: ['Keyword research', 'Content strategy', 'On-page SEO'] },
    { title: 'Technical SEO', short: 'Crawl, index & speed fixes', bullets: ['Site audits', 'Core Web Vitals', 'Redirects & sitemaps'] },
    { title: 'Link Building', short: 'High-quality backlinks', bullets: ['Outreach', 'Content partnerships', 'DA-based goals'] },
  ]

  return { props: { heroData, services } }
}
