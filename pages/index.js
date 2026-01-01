import dynamic from 'next/dynamic'
import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import Hero from '../components/hero/Hero'           // server-rendered hero
import CTABanner from '../components/cta/CTABanner'




// server-rendered components (lightweight)
import ServicesGrid from '../components/services/ServicesGrid'
import WhyChooseUs from '../components/why/WhyChooseUs'




// Client-only components (heavy/interactive)
const TrustStrip = dynamic(() => import('../components/trust/TrustStrip'), {
  ssr: false,
  loading: () => <div className="py-6 text-center text-sm text-gray-500">Loading partners…</div>,
})
const CaseStudyCard = dynamic(() => import('../components/case/CaseStudyCard'), {
  ssr: false,
  loading: () => <div className="p-6 border rounded text-sm text-gray-500">Loading case study…</div>,
})
const Testimonials = dynamic(() => import('../components/testimonials/Testimonial'), {
  ssr: false,
  loading: () => <div className="py-6 text-center text-sm text-gray-500">Loading testimonials…</div>,
})




export default function Home({ services, caseStudies, hero }) {
  return (
    <Layout>
      <SEO
        title="Helping brands grow digitally at a global level"
        description="Rank higher, grow traffic, and get predictable revenue. US & UK timezone support."
      />




      {/* HERO — server-rendered, center container for content */}
      <header className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
          <Hero data={hero} />
        </div>
      </header>




      {/* Trust strip — client-only carousel */}
      <section className="bg-white">
        <div className='text-2xl sm:text-2xl font-semibold text-center bg-white py-10  text-[var(--brand-red)]'>Brands we have worked with</div>
        <div className="max-w-6xl mx-auto px-4 py-6">
          <TrustStrip logos={['/images/neotires-logo.png', '/images/delicerecipes.png']} />
        </div>
      </section>




      {/* Services: server-rendered grid for SEO */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-center">Our Services</h2>
          <p className="mt-3 text-center text-gray-600 max-w-2xl mx-auto">
            At Brand Authority Builders, we build and manage every aspect of your digital presence – from search visibility and B2B demand generation to social media, website design, and user experience.
          </p>




          <div className="mt-8">
            <ServicesGrid services={services} />
          </div>
        </div>
      </section>




      {/* Selected Results (case studies) */}
      {/* <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold text-center">Selected Results</h2>
        <p className="mt-2 text-center text-sm text-gray-600">Real client outcomes, server-rendered for SEO.</p>




        <div className="grid gap-6 mt-8 md:grid-cols-3">
          {caseStudies.map((c) => (
            <div key={c.slug} className="mx-auto w-full">
              <CaseStudyCard data={c} />
            </div>
          ))}
        </div>
      </div>
    </section> */}




      {/* Why choose us */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <WhyChooseUs />
        </div>
      </section>




      {/* CTA Banner (centered container inside the banner component if needed) */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <CTABanner />
        </div>
      </section>




    </Layout>
  )
}




/** server-side fetching for SEO-critical content */
export async function getServerSideProps(context) {
  // fetch or construct critical content server-side (SEO)
  const services = [
    { title: 'Local SEO', slug: 'local-seo', short: 'Dominate your local market' },
    { title: 'E-Commerce SEO', slug: 'e-commerce-seo', short: 'Generate revenue with your E-Commerce business' },
    { title: 'Technical SEO', slug: 'technical-seo', short: 'Fix each and every technical issue of your website' },
    { title: 'On-Page SEO', slug: 'on-page-seo', short: 'Optimize every textual and visual aspect of your webpage' },
    { title: 'SEO Content Marketing', slug: 'seo-content-marketing', short: 'Generate content that ranks by considering intent of the user' },
    { title: 'Link Building', slug: 'link-building', short: 'Develop your brands authority with ethical practices' },
    { title: 'Generative Search Engines SEO', slug: 'generative-search-engines-seo', short: 'Appear in every generative search engine' }
  ]




  const caseStudies = [
    { slug: '', title: 'RetailCo — Traffic +120%', metric: '+120%', excerpt: 'Organic traffic growth after 6 months' },
    { slug: 'saasco', title: 'SaaSCo — MQLs +85%', metric: '+85%', excerpt: 'Lead volume & conversion lift' },
  ]




  const hero = { headline: 'Helping brands grow digitally at a global level', sub: 'Get more customers, clients, and revenue with Brand Authority Builders.' }




  return { props: { services, caseStudies, hero } }
}









