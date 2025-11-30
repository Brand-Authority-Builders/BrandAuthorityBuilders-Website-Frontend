import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

export default function Services({ services }) {
  return (
    <div>
      <SEO title="Services — Brand Authority Builders" />
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold">Our Services</h1>
        <p className="mt-3 text-gray-600">Each service has Problem → What we do → Benefits → Deliverables → Timeline → CTA</p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {services.map((s, i) => (
            <div key={i} className="border rounded p-6">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">Problem: {s.problem}</p>
              <p className="mt-2 text-sm">What we do: {s.what}</p>
              <p className="mt-2 text-sm">Benefits: {s.benefits}</p>
              <p className="mt-2 text-sm">Deliverables: {s.deliverables}</p>
              <p className="mt-2 text-sm">Timeline: {s.timeline}</p>
              <div className="mt-4" href="/contact" className="inline-block px-4 py-2 rounded bg-[var(--brand-red)] text-white">Book a Call</div>
            </div>
          ))}
        </div>

      </main>
      <Footer />
    </div>
  )
}

export async function getServerSideProps() {
  const services = [
    { title: 'SEO', problem: 'Low rankings and inconsistent traffic', what: 'Comprehensive strategy', benefits: 'More organic traffic, predictable leads', deliverables: 'KW map, content plan, on-page fixes', timeline: '3-6 months' },
    { title: 'Local SEO', problem: 'Poor local visibility', what: 'GMB optimization & citations', benefits: 'More local visits & calls', deliverables: 'GMB setup, citations', timeline: '4-12 weeks' },
    { title: 'Link Building', problem: 'Low domain authority', what: 'Authority link acquisition', benefits: 'Stronger rankings', deliverables: 'Backlink reports', timeline: 'Ongoing' },
  ]
  return { props: { services } }
}
