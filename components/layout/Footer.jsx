import Link from "next/link"
import { MapPin, ArrowUpRight } from "lucide-react"

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

export default function Footer() {
  const year = new Date().getFullYear()

  const sitemap = [
    {
      title: "Services",
      links: [
        { label: "SEO",                href: "/services" },
        { label: "B2B Lead Generation", href: "/services" },
        { label: "Website Optimization",href: "/services" },
        { label: "Data as a Service",   href: "/services" },
        { label: "Chrome Extension",    href: "/linkedin-extension" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About",        href: "/about" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Contact",      href: "/contact" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Book a Call",   href: "https://calendly.com/arnav-brandauthoritybuilders/new-meeting", external: true },
        { label: "LinkedIn",      href: "https://www.linkedin.com/company/brandauthoritybuilders", external: true },
        { label: "Email Us",      href: "mailto:contact@brandauthoritybuilders.com", external: true },
      ],
    },
  ]

  return (
    <footer className="bg-[#040810] border-t border-white/[0.05]">

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-14 xl:gap-20">

          {/* Brand column */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/brand-logo.png"
                alt="Brand Authority Builders"
                className="h-10 w-auto brightness-0 invert opacity-80"
              />
            </Link>

            <p className="text-sm text-white/35 leading-relaxed max-w-[240px]">
              ROI-first growth for brands — transparent reporting, timezone-aligned teams, and measurable results.
            </p>

            <div className="flex items-start gap-2 text-xs text-white/28">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <p className="leading-relaxed max-w-[220px]">
                Building Q2, Aurum Q Parc, Navi Mumbai, Maharashtra 400710
              </p>
            </div>

            {/* LinkedIn social */}
            <a
              href="https://www.linkedin.com/company/brandauthoritybuilders"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/[0.08] text-white/35 hover:text-white hover:border-white/20 transition-all text-xs"
            >
              <LinkedInIcon />
              Follow on LinkedIn
            </a>
          </div>

          {/* Sitemap columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            {sitemap.map((col) => (
              <div key={col.title}>
                <h4 className="text-[10px] font-display font-semibold tracking-[0.2em] text-white/35 uppercase mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-1 text-sm text-white/45 hover:text-white transition-colors duration-200"
                        >
                          {l.label}
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -mt-0.5" />
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-14 pt-10 border-t border-white/[0.05] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-white/60 mb-1">Get weekly growth insights</p>
            <p className="text-xs text-white/28">No spam. Unsubscribe anytime.</p>
          </div>
          <form
            action="/api/subscribe"
            method="POST"
            className="flex gap-2 w-full sm:w-auto"
          >
            <input
              type="email"
              name="email"
              required
              placeholder="you@company.com"
              className="flex-1 sm:w-56 px-4 py-2.5 rounded-xl text-sm bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-white/25 focus:outline-none focus:border-white/20 transition-colors"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#D34E4E] text-white text-sm font-semibold hover:bg-[#B73636] transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.04] bg-[#030709]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/22">
            © {year} Brand Authority Builders. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/22">
            <Link href="/contact" className="hover:text-white/50 transition-colors">Contact</Link>
            <span>·</span>
            <span>Made with care by BAB</span>
          </div>
        </div>
      </div>

      {/* ── Brand accent strip ── */}
      <div
        className="h-[3px]"
        style={{ background: 'linear-gradient(90deg, #D34E4E, #F2C14E 50%, #4C77FF)' }}
        aria-hidden
      />
    </footer>
  )
}
