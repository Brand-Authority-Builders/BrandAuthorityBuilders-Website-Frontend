import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { MapPin } from "lucide-react"

export default function Footer() {

  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-b from-white to-neutral-50 border-t border-neutral-200 overflow-hidden">

      {/* subtle top glow */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[radial-gradient(circle,#FF5B4D,transparent_70%)]" />

      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-16 md:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-5">

            <Link
              href="/"
              className="inline-flex items-center"
            >

              <img
                src="/images/brand-logo.png"
                alt="Brand Authority Builders Logo"
                className="h-12 md:h-14 w-auto object-contain"
              />

            </Link>

            <p className="mt-6 text-[15px] md:text-base text-neutral-600 leading-relaxed max-w-md">
              ROI-first growth for brands, clear reporting, timezone aligned teams, and measurable growth.
            </p>

            <div className="flex items-start gap-3 mt-8">

              <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#FF5B4D]" />

              <p className="text-sm text-neutral-500 leading-relaxed max-w-md">
                Building Q2, Aurum Q Parc, Thane - Belapur Rd, Reliance Corporate Park, MIDC Industrial Area, Ghansoli, Navi Mumbai, Maharashtra 400710
              </p>

            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-8">

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/brandauthoritybuilders"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="h-11 w-11 rounded-2xl border border-neutral-200 bg-white hover:border-[#FF5B4D] hover:bg-[#fff5f3] flex items-center justify-center transition-all duration-300 shadow-sm"
              >

                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">

                  <path d="M4 4.5C4 5.88071 2.88071 7 1.5 7C0.119287 7 -1 5.88071 -1 4.5C-1 3.11929 0.119287 2 1.5 2C2.88071 2 4 3.11929 4 4.5Z" fill="currentColor" className="text-neutral-700"/>

                  <rect x="0.5" y="8" width="3" height="12" rx="0.5" fill="currentColor" className="text-neutral-700"/>

                  <path d="M7 8H11V20H7z" fill="currentColor" className="text-neutral-700"/>

                  <path d="M14 8C16 8 18 9 18 12V20H14V12C14 11 13 10 12 10C11 10 10 11 10 12V20H6V8H10V9C10.6 8.2 11.8 7 14 7Z" fill="currentColor" className="text-neutral-700"/>

                </svg>

              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/people/Brand-Authority-Builders/61587242341007/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-11 w-11 rounded-2xl border border-neutral-200 bg-white hover:border-[#FF5B4D] hover:bg-[#fff5f3] flex items-center justify-center transition-all duration-300 shadow-sm"
              >

                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-neutral-700">

                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>

                </svg>

              </a>

              {/* X */}
              <a
                href="https://x.com/authority84011"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="h-11 w-11 rounded-2xl border border-neutral-200 bg-white hover:border-[#FF5B4D] hover:bg-[#fff5f3] flex items-center justify-center transition-all duration-300 shadow-sm"
              >

                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-neutral-700">

                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>

                </svg>

              </a>

            </div>

          </div>

          {/* Links */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">

            <div>

              <h4 className="text-sm font-bold tracking-wide text-neutral-900 mb-5">
                Services
              </h4>

              <ul className="space-y-3 text-sm text-neutral-600">

                <li>
                  <Link href="/services" className="hover:text-[#FF5B4D] transition-colors duration-300">
                    All Services
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-[#FF5B4D] transition-colors duration-300">
                    Get a Quote
                  </Link>
                </li>

              </ul>

            </div>

            <div>

              <h4 className="text-sm font-bold tracking-wide text-neutral-900 mb-5">
                Company
              </h4>

              <ul className="space-y-3 text-sm text-neutral-600">

                <li>
                  <Link href="/about" className="hover:text-[#FF5B4D] transition-colors duration-300">
                    About
                  </Link>
                </li>

                <li>
                  <Link href="/case-studies" className="hover:text-[#FF5B4D] transition-colors duration-300">
                    Case Studies
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-[#FF5B4D] transition-colors duration-300">
                    Contact
                  </Link>
                </li>

              </ul>

            </div>

            <div>

              <h4 className="text-sm font-bold tracking-wide text-neutral-900 mb-5">
                Connect
              </h4>

              <ul className="space-y-3 text-sm text-neutral-600">

                <li>

                  <a
                    href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF5B4D] transition-colors duration-300"
                  >
                    Book a Call
                  </a>

                </li>

                <li>

                  <a
                    href="https://www.linkedin.com/company/brandauthoritybuilders"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF5B4D] transition-colors duration-300"
                  >
                    LinkedIn
                  </a>

                </li>

              </ul>

            </div>

          </div>

        </div>

        <Separator className="my-10 bg-neutral-200" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div className="text-sm text-neutral-500 text-center md:text-left">
            © {year} Brand Authority Builders. All rights reserved.
          </div>

          <div className="flex items-center justify-center md:justify-end gap-4 text-sm text-neutral-500">

            <Link
              href="/contact"
              className="hover:text-[#FF5B4D] transition-colors duration-300"
            >
              Contact
            </Link>

            <div className="hidden sm:flex items-center gap-2">

              <span>Made with</span>

              <svg width="14" height="14" viewBox="0 0 24 24">

                <path
                  d="M12 21s-8-6.7-8-11a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 4.3-8 11-8 11z"
                  fill="currentColor"
                  className="text-[#FF5B4D]"
                />

              </svg>

              <span>by BrandAuthorityBuilders</span>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#FF5B4D] via-orange-400 to-[#FF5B4D]" />

    </footer>
  )
}