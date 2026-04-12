import SEO from '../components/seo/SEO'
import Layout from '../components/layout/Layout'
import { MapPin, Mail, Calendar, ArrowRight } from "lucide-react"

export default function Contact() {
  return (
    <Layout>
      <SEO
        title="Contact — Brand Authority Builders"
        description="Get in touch to start growing your brand. Book a strategy call or send us a message."
      />

      {/* ── Hero ── */}
      <section className="relative bg-[#070B14] pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-texture pointer-events-none" />
        <div
          className="absolute top-0 left-1/3 w-[500px] h-[400px] rounded-full opacity-12 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #D34E4E, transparent 70%)' }}
        />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-5">
            Let&apos;s talk
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
            Start your growth{' '}
            <span className="text-stroke-red">conversation.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Book a free 30-minute strategy call, and we&apos;ll deliver a free audit of your current digital position within 48 hours.
          </p>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="bg-white py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[1fr_480px] gap-14">

            {/* Contact form */}
            <div>
              <h2 className="font-display text-3xl font-extrabold text-[#070B14] mb-8">
                Send us a message
              </h2>
              <form className="space-y-5" action="/api/contact" method="POST">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#4A4F57] mb-2" htmlFor="firstName">
                      First name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      placeholder="Arjun"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#070B14] placeholder:text-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#D34E4E] focus:ring-1 focus:ring-[#D34E4E]/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4A4F57] mb-2" htmlFor="lastName">
                      Last name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      placeholder="Mehta"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#070B14] placeholder:text-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#D34E4E] focus:ring-1 focus:ring-[#D34E4E]/20 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A4F57] mb-2" htmlFor="email">
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#070B14] placeholder:text-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#D34E4E] focus:ring-1 focus:ring-[#D34E4E]/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A4F57] mb-2" htmlFor="company">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#070B14] placeholder:text-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#D34E4E] focus:ring-1 focus:ring-[#D34E4E]/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A4F57] mb-2" htmlFor="service">
                    What are you looking for?
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#070B14] bg-[#F9FAFB] focus:outline-none focus:border-[#D34E4E] focus:ring-1 focus:ring-[#D34E4E]/20 transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="seo">SEO</option>
                    <option value="b2b-lead-gen">B2B Lead Generation</option>
                    <option value="website-optimization">Website Optimization</option>
                    <option value="daas">Data as a Service (DaaS)</option>
                    <option value="linkedin-extension">LinkedIn Chrome Extension</option>
                    <option value="other">Other / Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A4F57] mb-2" htmlFor="message">
                    Tell us about your goals
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="What are you trying to achieve? What's your current situation? The more context, the better."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#070B14] placeholder:text-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#D34E4E] focus:ring-1 focus:ring-[#D34E4E]/20 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D34E4E] text-white font-semibold text-sm hover:bg-[#B73636] transition-all shadow-[0_0_24px_rgba(211,78,78,0.35)] hover:shadow-[0_0_36px_rgba(211,78,78,0.5)] hover:-translate-y-0.5"
                >
                  Send message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              {/* Book a call CTA */}
              <div
                className="rounded-2xl border border-white/[0.07] p-7"
                style={{ background: '#070B14' }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#D34E4E]/10 flex items-center justify-center mb-5">
                  <Calendar className="w-5 h-5 text-[#D34E4E]" />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  Prefer to talk directly?
                </h3>
                <p className="text-white/45 text-sm leading-relaxed mb-6">
                  Book a free 30-minute strategy session. We&apos;ll review your current digital position and identify your biggest growth opportunities.
                </p>
                <a
                  href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D34E4E] text-white text-sm font-semibold hover:bg-[#B73636] transition-colors"
                >
                  Book a free call
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Email */}
              <div className="rounded-2xl border border-gray-100 bg-[#F9FAFB] p-6">
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-[#D34E4E]/08 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#D34E4E]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#070B14] text-sm mb-1">Email us</p>
                    <a
                      href="mailto:contact@brandauthoritybuilders.com"
                      className="text-sm text-[#D34E4E] hover:underline"
                    >
                      contact@brandauthoritybuilders.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-2xl border border-gray-100 bg-[#F9FAFB] p-6">
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-[#4C77FF]/08 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#4C77FF]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#070B14] text-sm mb-1">Office</p>
                    <p className="text-sm text-[#4A4F57] leading-relaxed">
                      Building Q2, Aurum Q Parc, Thane-Belapur Rd,<br />
                      Reliance Corporate Park, MIDC, Ghansoli,<br />
                      Navi Mumbai, Maharashtra 400710
                    </p>
                  </div>
                </div>
              </div>

              {/* Guarantee */}
              <div
                className="rounded-2xl border border-[#D34E4E]/20 p-6"
                style={{ background: 'rgba(211,78,78,0.04)' }}
              >
                <p className="text-sm font-semibold text-[#D34E4E] mb-1">Free audit, no commitment</p>
                <p className="text-xs text-[#4A4F57] leading-relaxed">
                  Every inquiry gets a free audit of your current digital presence delivered within 48 hours. No sales pitch, no commitment required.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  )
}
