// import Link from "next/link"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Separator } from "@/components/ui/separator"
// import { MapPin } from "lucide-react"

// export default function Footer() {
//   const year = new Date().getFullYear()

//   return (
//     <footer className="relative bg-gradient-to-b from-white to-gray-50 border-t border-gray-200">
//       {/* Top wave divider */}
//       <div className="pointer-events-none">
//         <svg className="w-full h-12 md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none">
//           <path d="M0,32 C360,96 720,0 1080,32 C1260,48 1380,16 1440,32 L1440 0 L0 0 Z" fill="currentColor" className="text-white/90" />
//         </svg>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12 md:py-16">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

//           {/* Brand & social */}
//           <div className="space-y-4">
//             <Link href="/" className="inline-flex items-center gap-3">
//               <img
//                 src="/images/brand-logo.png"
//                 alt="Brand Authority Builders Logo"
//                 className="h-12 w-auto object-contain"
//               />
//             </Link>

//             <p className="text-sm text-gray-600 max-w-xs">
//               ROI-first growth for brands — clear reporting, timezone aligned teams, and measurable growth.
//             </p>

//             <div className="flex items-start gap-2 mt-4 text-xs text-gray-600">
//               <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gray-500" />
//               <p className="max-w-xs">
//                 Building Q2, Aurum Q Parc, Thane - Belapur Rd, Reliance Corporate Park, MIDC Industrial Area, Ghansoli, Navi Mumbai, Maharashtra 400710
//               </p>
//             </div>

//             <div className="flex items-center gap-3 mt-4">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 asChild
//                 className="rounded-md hover:bg-gray-100"
//               >
//                 <a
//                   href="https://www.linkedin.com/company/brandauthoritybuilders"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label="LinkedIn"
//                 >
//                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
//                     <path d="M4 4.5C4 5.88071 2.88071 7 1.5 7C0.119287 7 -1 5.88071 -1 4.5C-1 3.11929 0.119287 2 1.5 2C2.88071 2 4 3.11929 4 4.5Z" fill="currentColor" className="text-gray-700"/>
//                     <rect x="0.5" y="8" width="3" height="12" rx="0.5" fill="currentColor" className="text-gray-700"/>
//                     <path d="M7 8H11V20H7z" fill="currentColor" className="text-gray-700"/>
//                     <path d="M14 8C16 8 18 9 18 12V20H14V12C14 11 13 10 12 10C11 10 10 11 10 12V20H6V8H10V9C10.6 8.2 11.8 7 14 7Z" fill="currentColor" className="text-gray-700"/>
//                   </svg>
//                 </a>
//               </Button>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 asChild
//                 className="rounded-md hover:bg-gray-100"
//               >
//                 <a
//                   href="https://www.facebook.com/people/Brand-Authority-Builders/61587242341007/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label="Facebook"
//                 >
//                   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700" aria-hidden>
//                     <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                   </svg>
//                 </a>
//               </Button>

//               <Button
//   variant="ghost"
//   size="icon"
//   asChild
//   className="rounded-md hover:bg-gray-100">
//     <a
//     href="https://x.com/authority84011"
//     target="_blank"
//     rel="noopener noreferrer"
//     aria-label="Twitter"
//     >
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700" aria-hidden="true">
//       <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
//     </svg>
//   </a>
// </Button>

//             </div>
//           </div>

//           {/* Sitemap columns */}
//           <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-6">
//             <div>
//               <h4 className="text-sm font-semibold mb-3">Services</h4>
//               <ul className="space-y-2 text-sm text-gray-600">
//                 <li><Link href="/services" className="hover:underline hover:text-gray-900 transition">All Services</Link></li>
//                 <li><Link href="/contact" className="hover:underline hover:text-gray-900 transition">Get a Quote</Link></li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-sm font-semibold mb-3">Company</h4>
//               <ul className="space-y-2 text-sm text-gray-600">
//                 <li><Link href="/about" className="hover:underline hover:text-gray-900 transition">About</Link></li>
//                 <li><Link href="/case-studies" className="hover:underline hover:text-gray-900 transition">Case Studies</Link></li>
//                 <li><Link href="/contact" className="hover:underline hover:text-gray-900 transition">Contact</Link></li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-sm font-semibold mb-3">Connect</h4>
//               <ul className="space-y-2 text-sm text-gray-600">
//                 <li>
//                   <a 
//                     href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="hover:underline hover:text-gray-900 transition"
//                   >
//                     Book a Call
//                   </a>
//                 </li>
//                 <li>
//                   <a 
//                     href="https://www.linkedin.com/company/brandauthoritybuilders" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="hover:underline hover:text-gray-900 transition"
//                   >
//                     LinkedIn
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           {/* Newsletter */}
//           <div className="col-span-1 md:col-span-4 lg:col-span-1">
//             <h4 className="text-sm font-semibold mb-3">Get growth tips — no spam</h4>

//             <form
//               action="/api/subscribe"
//               method="POST"
//               className="flex flex-col gap-3"
//             >
//               <Input
//                 id="email"
//                 name="email"
//                 type="email"
//                 required
//                 placeholder="you@company.com"
//                 aria-label="Email address"
//               />
//               <Button
//                 type="submit"
//                 className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
//               >
//                 Subscribe
//               </Button>
//             </form>

//             <p className="mt-3 text-xs text-gray-500 max-w-xs">
//             Weekly growth insights delivered to your inbox.
//             </p>
//           </div>
//         </div>

//         <Separator className="my-8" />

//         {/* Footer bottom row */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="text-xs text-gray-500">
//             © {year} Brand Authority Builders. All rights reserved.
//           </div>

//           <div className="flex items-center gap-4">
//             <Link href="/contact" className="text-sm text-gray-600 hover:underline hover:text-gray-900 transition">Contact</Link>
//             <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
//               <span>Made with</span>
//               <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
//                 <path d="M12 21s-8-6.7-8-11a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 4.3-8 11-8 11z" fill="currentColor" className="text-red-400"/>
//               </svg>
//               <span>by BrandAuthorityBuilders</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Decorative bottom strip */}
//       <div className="h-2 w-full bg-gradient-to-r from-[var(--brand-red)] via-pink-400 to-indigo-400" aria-hidden />
//     </footer>
//   )
// }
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