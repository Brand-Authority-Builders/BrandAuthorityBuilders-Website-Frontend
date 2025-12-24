import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-b from-white to-gray-50 border-t border-gray-200">
      {/* Top wave divider */}
      <div className="pointer-events-none">
        <svg className="w-full h-12 md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,32 C360,96 720,0 1080,32 C1260,48 1380,16 1440,32 L1440 0 L0 0 Z" fill="currentColor" className="text-white/90" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand & social */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--brand-red)] text-white flex items-center justify-center font-bold shadow">
                BAB
              </div>
              <div className="text-sm font-semibold">Brand Authority Builders</div>
            </Link>

            <p className="text-sm text-gray-600 max-w-xs">
              ROI-first SEO for US & UK brands — clear reporting, timezone aligned teams, and measurable growth.
            </p>

            <div className="flex items-center gap-3 mt-3">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-md hover:bg-gray-100"
              >
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 4.5C4 5.88071 2.88071 7 1.5 7C0.119287 7 -1 5.88071 -1 4.5C-1 3.11929 0.119287 2 1.5 2C2.88071 2 4 3.11929 4 4.5Z" fill="currentColor" className="text-gray-700"/>
                    <rect x="0.5" y="8" width="3" height="12" rx="0.5" fill="currentColor" className="text-gray-700"/>
                    <path d="M7 8H11V20H7z" fill="currentColor" className="text-gray-700"/>
                    <path d="M14 8C16 8 18 9 18 12V20H14V12C14 11 13 10 12 10C11 10 10 11 10 12V20H6V8H10V9C10.6 8.2 11.8 7 14 7Z" fill="currentColor" className="text-gray-700"/>
                  </svg>
                </a>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-md hover:bg-gray-100"
              >
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M20 7.5c-.6.3-1.2.6-1.9.7.7-.4 1.2-1.1 1.5-1.9-.7.4-1.4.6-2.2.8-1.2-1.2-3.2-1.3-4.5-.1-1 .9-1.3 2.4-.8 3.6-2.6-.1-5-1.4-6.6-3.5-.9 1.6-.3 3.6 1.1 4.6-.5 0-.9-.2-1.3-.4 0 1.4 1 2.7 2.3 3-.6.2-1.3.2-1.9.1.5 1.6 2.1 2.7 3.9 2.7C6.1 19.2 3.9 20 1.6 19.7c2 1.2 4.3 1.8 6.7 1.8 8 0 12.4-6.7 12.4-12.5v-.6c.9-.6 1.7-1.4 2.3-2.3-.8.4-1.6.7-2.4.8z" fill="currentColor" className="text-gray-700"/>
                  </svg>
                </a>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-md hover:bg-gray-100"
              >
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M12 .5C5.7.5.9 5.3.9 11.6c0 4.6 3 8.5 7.1 9.9.5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.2 3 .9.1-.7.4-1.3.7-1.6-2.3-.3-4.7-1.2-4.7-5.4 0-1.2.4-2.1 1-2.9-.1-.3-.4-1.4.1-2.9 0 0 .8-.3 2.9 1 1-.3 2-.4 3-.4s2 .1 3 .4c2-1.3 2.9-1 2.9-1 .5 1.5.2 2.6.1 2.9.7.8 1 1.8 1 2.9 0 4.2-2.4 5.1-4.7 5.4.5.4.8 1 .8 2v3c0 .3.2.6.7.5 4.1-1.4 7.1-5.3 7.1-9.9C23 5.3 18.3.5 12 .5z" fill="currentColor" className="text-gray-700"/>
                  </svg>
                </a>
              </Button>
            </div>
          </div>

          {/* Sitemap columns */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/services/seo-audit" className="hover:underline hover:text-gray-900 transition">SEO Audit</Link></li>
                <li><Link href="/services/technical-seo" className="hover:underline hover:text-gray-900 transition">Technical SEO</Link></li>
                <li><Link href="/services/content" className="hover:underline hover:text-gray-900 transition">Content & Authority</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/about" className="hover:underline hover:text-gray-900 transition">About</Link></li>
                <li><Link href="/case-studies" className="hover:underline hover:text-gray-900 transition">Case Studies</Link></li>
                <li><Link href="/careers" className="hover:underline hover:text-gray-900 transition">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/blog" className="hover:underline hover:text-gray-900 transition">Blog</Link></li>
                <li><Link href="/guides" className="hover:underline hover:text-gray-900 transition">Guides</Link></li>
                <li><Link href="/pricing" className="hover:underline hover:text-gray-900 transition">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/privacy" className="hover:underline hover:text-gray-900 transition">Privacy</Link></li>
                <li><Link href="/terms" className="hover:underline hover:text-gray-900 transition">Terms</Link></li>
                <li><Link href="/security" className="hover:underline hover:text-gray-900 transition">Security</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-span-1 md:col-span-4 lg:col-span-1">
            <h4 className="text-sm font-semibold mb-3">Get growth tips — no spam</h4>

            <form
              action="/api/subscribe"
              method="POST"
              className="flex flex-col gap-3"
            >
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                aria-label="Email address"
              />
              <Button
                type="submit"
                className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
              >
                Subscribe
              </Button>
            </form>

            <p className="mt-3 text-xs text-gray-500 max-w-xs">
              By subscribing you agree to our <Link href="/privacy" className="underline hover:text-gray-700">privacy policy</Link>.
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Footer bottom row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-xs text-gray-500">
            © {year} Brand Authority Builders. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <Link href="/contact" className="text-sm text-gray-600 hover:underline hover:text-gray-900 transition">Contact</Link>
            <Link href="/sitemap.xml" className="text-sm text-gray-600 hover:underline hover:text-gray-900 transition">Sitemap</Link>
            <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
              <span>Made with</span>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 21s-8-6.7-8-11a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 4.3-8 11-8 11z" fill="currentColor" className="text-red-400"/>
              </svg>
              <span>in UK & US timezones</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom strip */}
      <div className="h-2 w-full bg-gradient-to-r from-[var(--brand-red)] via-pink-400 to-indigo-400" aria-hidden />
    </footer>
  )
}
