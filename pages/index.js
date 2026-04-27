import dynamic from 'next/dynamic'
import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import Hero from '../components/hero/Hero'
import ServicesGrid from '../components/services/ServicesGrid'
import WhyChooseUs from '../components/why/WhyChooseUs'
import CTABanner from '../components/cta/CTABanner'

const TrustStrip = dynamic(() => import('../components/trust/TrustStrip'), {
  ssr: false,
  loading: () => <div className="bg-[#070B14] py-16" />,
})

const Testimonials = dynamic(() => import('../components/testimonials/Testimonial'), { ssr: false })

const testimonials = [
  {
    quote: "Brand Authority Builders took our organic traffic from near zero to a consistent top-3 ranking in under 6 months. Their reporting is refreshingly transparent — we always know exactly what's happening and why.",
    name: "Arjun Mehta",
    role: "Head of Marketing",
    company: "NeoTires",
  },
  {
    quote: "The B2B lead generation playbook they built for us completely changed how we prospect. We went from cold outreach with <5% reply rates to qualified inbounds within 60 days.",
    name: "Priya Sharma",
    role: "Founder",
    company: "Delice Recipes",
  },
  {
    quote: "What sets them apart is the ROI discipline. Every initiative we run together has a clear revenue hypothesis attached to it. No fluff, no filler — just measurable growth.",
    name: "Rahul Verma",
    role: "VP Growth",
    company: "SaaS Client",
  },
]

export default function Home({ services, hero }) {
  return (
    <Layout>
      <SEO
        title="Helping brands grow digitally at a global level"
        description="Rank higher, grow traffic, and get predictable revenue. Brand Authority Builders delivers ROI-first SEO and B2B growth for global brands."
      />

      {/* ── Hero ── */}
      <Hero data={hero} />

      {/* ── Trust / Logo marquee ── */}
      <TrustStrip logos={['/images/neotires-logo.png', '/images/delicerecipes.png']} />

      {/* ── Services ── */}
      <ServicesGrid />

      {/* ── Why Choose Us + Stats ── */}
      <WhyChooseUs />

      {/* ── Testimonials ── */}
      <section className="bg-[#070B14] py-24 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-3">
              Client stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Brands who trust us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <Testimonials key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABanner />
    </Layout>
  )
}

export async function getServerSideProps() {
  const hero = {
    headline: 'Helping brands grow digitally at a global level',
    sub: 'Get more customers, clients, and revenue with Brand Authority Builders.',
  }

  return { props: { hero } }
}
