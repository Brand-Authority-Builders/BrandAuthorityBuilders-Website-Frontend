import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp } from "lucide-react"

export default function Hero({ data }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20">

      {/* Decorative glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[var(--brand-red)] opacity-[0.15] blur-[140px] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT SIDE */}
        <div className="animate-[fadeUp_0.8s_ease_0.1s_backwards]">
          <Badge 
            variant="secondary" 
            className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)] hover:bg-[var(--brand-red-soft)]"
          >
            <TrendingUp className="w-3 h-3 mr-1" />
            Trusted by 50+ brands
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            {data.headline}
          </h1>

          <p className="mt-5 text-lg md:text-xl text-gray-700 max-w-lg">
            {data.sub}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)] shadow-lg shadow-red-200 hover:shadow-xl hover:shadow-red-300 transition-all"
            >
              <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-gray-300 hover:bg-gray-100"
            >
              <Link href="/case-studies">
                View Case Studies
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-sm text-gray-500 flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Free analysis and strategy for your business within 48 hours.
          </p>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div
          aria-hidden
          className="flex justify-center animate-[fadeUp_0.8s_ease_0.3s_backwards]"
        >
          <div className="rounded-3xl bg-white shadow-2xl shadow-gray-300/50 p-6 w-full max-w-md relative border border-gray-100">

            {/* Floating badge */}
            <Badge 
              className="absolute -top-3 -right-3 bg-[var(--brand-red)] text-white shadow-lg px-3 py-1.5 text-xs"
            >
              +32% Avg Traffic Lift
            </Badge>

            <Image
              src="/images/graph.png"
              alt="SEO performance dashboard"
              width={700}
              height={420}
              className="rounded-xl w-full h-auto"
              priority
            />

            {/* Stats overlay */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-gray-100">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[var(--brand-red)]">120%</div>
                  <div className="text-xs text-gray-600">Traffic</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--brand-red)]">85%</div>
                  <div className="text-xs text-gray-600">Leads</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--brand-red)]">3.2x</div>
                  <div className="text-xs text-gray-600">ROI</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  )
}
