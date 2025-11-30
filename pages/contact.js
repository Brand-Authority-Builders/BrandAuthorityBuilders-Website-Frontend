import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'

export default function Contact() {
  return (
    <div>
      <SEO title="Contact — Brand Authority Builders" />
      <Header />
      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-extrabold">Contact / Book a Call</h1>
        <p className="text-gray-600 mt-2">I will add contact handling later — for now this is a static form that posts to mailto or can be wired to a serverless function.</p>

        <form className="mt-6 grid gap-4">
          <input placeholder="Name" className="border p-3 rounded" />
          <input placeholder="Email" className="border p-3 rounded" />
          <input placeholder="Website (optional)" className="border p-3 rounded" />
          <textarea placeholder="Tell us about your goals" className="border p-3 rounded h-32" />
          <div className="flex gap-3">
            <button type="button" className="px-4 py-2 rounded bg-[var(--brand-red)] text-white">Book a Strategy Call</button>
            <button type="button" className="px-4 py-2 rounded border">Get Free SEO Plan</button>
          </div>
        </form>

      </main>
      <Footer />
    </div>
  )
}
