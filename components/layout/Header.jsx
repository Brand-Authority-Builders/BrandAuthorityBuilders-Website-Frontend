import Link from 'next/link'

export default function Header() {
  return (
    // <header className="bg-white shadow-sm">
    //   <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
    //     <div className="flex items-center gap-3">
    //       <div className="w-10 h-10 rounded-full bg-[var(--brand-red)] flex items-center justify-center text-white font-bold">BAB</div>
    //       <div>
    //         <Link href="/" className="font-semibold text-xl">Brand Authority Builders</Link>
    //         <div className="text-xs text-gray-500">SEO Agency for US & UK Brands</div>
    //       </div>
    //     </div>

    //     <nav className="hidden md:flex gap-6 items-center">
    //       <Link href="/about">About</Link>
    //       <Link href="/services">Services</Link>
    //       <Link href="/case-studies">Case Studies</Link>
    //       <Link href="/contact" className="px-4 py-2 rounded-md border border-[var(--brand-red)]">Book a Call</Link>
    //     </nav>

    //     <div className="md:hidden">
    //       <Link href="/contact" className="px-3 py-2 rounded bg-[var(--brand-red)] text-white text-sm">Book</Link>
    //     </div>
    //   </div>
    // </header>
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
  <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
    <Link href="/" className="flex items-center gap-3 text-lg font-semibold">
      <div className="w-10 h-10 rounded-full bg-[var(--brand-red)] text-white flex items-center justify-center">BAB</div>
      <span className="hidden sm:inline">Brand Authority Builders</span>
    </Link>

    <nav className="hidden md:flex gap-6 items-center">
      <Link href="/services">Services</Link>
      <Link href="/case-studies">Case Studies</Link>
      <Link href="/about">About</Link>
      <Link href="/contact" className="px-4 py-2 rounded-md border border-[var(--brand-red)]">Book</Link>
    </nav>

    <div className="md:hidden">
      {/* mobile menu button */}
    </div>
  </div>
</header>
  )
}
