import Link from 'next/link'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"

export default function CTABanner() {
  return (
    <section className="py-12">
      <Card className="relative overflow-hidden border-0 shadow-2xl">
        {/* Gradient background */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ff7a7a]"
          aria-hidden
        />
        
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" aria-hidden />
        
        <CardContent className="relative p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">
                Ready to grow predictable organic revenue?
              </h3>
              <p className="mt-3 text-white/90 text-base md:text-lg max-w-2xl">
                Book a short audit call and we&apos;ll show 3 quick wins you can implement in 30 days.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg font-semibold"
              >
                <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book audit
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/services">
                  View services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
