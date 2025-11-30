export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row md:justify-between gap-6">
          <div>
            <div className="font-semibold">Brand Authority Builders</div>
            <div>SEO Agency — US & UK timezone support</div>
          </div>
          <div>
            <div>Contact</div>
            <div className="text-xs">email@example.com</div>
          </div>
        </div>
        <div className="mt-6 text-xs">© {new Date().getFullYear()} Brand Authority Builders. All rights reserved.</div>
      </div>
    </footer>
  )
}
