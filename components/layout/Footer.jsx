import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { MapPin } from "lucide-react"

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
              <img
                src="/images/brand-logo.png"
                alt="Brand Authority Builders Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-gray-600 max-w-xs">
              ROI-first growth for brands — clear reporting, timezone aligned teams, and measurable growth.
            </p>

            <div className="flex items-start gap-2 mt-4 text-xs text-gray-600">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gray-500" />
              <p className="max-w-xs">
                Building Q2, Aurum Q Parc, Thane - Belapur Rd, Reliance Corporate Park, MIDC Industrial Area, Ghansoli, Navi Mumbai, Maharashtra 400710
              </p>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-md hover:bg-gray-100"
              >
                <a
                  href="https://www.linkedin.com/company/brandauthoritybuilders"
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
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700" aria-hidden>
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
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
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700" aria-hidden>
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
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
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700" aria-hidden>
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </Button>
            </div>
          </div>

          {/* Sitemap columns */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-semibold mb-3">Services</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/services" className="hover:underline hover:text-gray-900 transition">All Services</Link></li>
                <li><Link href="/contact" className="hover:underline hover:text-gray-900 transition">Get a Quote</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/about" className="hover:underline hover:text-gray-900 transition">About</Link></li>
                <li><Link href="/case-studies" className="hover:underline hover:text-gray-900 transition">Case Studies</Link></li>
                <li><Link href="/contact" className="hover:underline hover:text-gray-900 transition">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a 
                    href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-gray-900 transition"
                  >
                    Book a Call
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.linkedin.com/company/brandauthoritybuilders" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-gray-900 transition"
                  >
                    LinkedIn
                  </a>
                </li>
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
            Weekly growth insights delivered to your inbox.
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
            <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
              <span>Made with</span>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 21s-8-6.7-8-11a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 4.3-8 11-8 11z" fill="currentColor" className="text-red-400"/>
              </svg>
              <span>by BrandAuthorityBuilders</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom strip */}
      <div className="h-2 w-full bg-gradient-to-r from-[var(--brand-red)] via-pink-400 to-indigo-400" aria-hidden />
    </footer>
  )
}
