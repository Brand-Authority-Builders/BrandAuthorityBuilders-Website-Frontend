import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search, ShoppingCart, Code, FileText, Pencil, Link as LinkIcon, Sparkles } from "lucide-react"

const iconMap = {
  'local-seo': Search,
  'e-commerce-seo': ShoppingCart,
  'technical-seo': Code,
  'on-page-seo': FileText,
  'seo-content-marketing': Pencil,
  'link-building': LinkIcon,
  'generative-search-engines-seo': Sparkles,
}

export default function ServicesGrid({ services = [] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
      {services.map((s) => {
        const Icon = iconMap[s.slug] || Search
        return (
          <Card
            key={s.slug}
            className="group relative overflow-hidden transition-all hover:shadow-xl hover:scale-[1.02] border-gray-200 hover:border-[var(--brand-red)]/30"
          >
            <CardHeader>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all group-hover:scale-110"
                style={{
                  background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                }}
              >
                <Icon 
                  className="w-6 h-6 text-[var(--brand-red)] transition-transform group-hover:rotate-12" 
                  strokeWidth={2}
                />
              </div>
              <CardTitle className="text-xl font-semibold tracking-tight">
                {s.title}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                {s.short}
              </CardDescription>
            </CardHeader>

            <CardFooter className="flex items-center justify-between">
              <Button
                asChild
                variant="ghost"
                className="text-[var(--brand-red)] hover:text-[var(--brand-red-dark)] p-0 h-auto font-medium group/btn"
              >
                <Link href={`/services/${s.slug}`}>
                  Learn more
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </Button>

              {s.timeline && (
                <span className="text-xs text-gray-500">
                  {s.timeline}
                </span>
              )}
            </CardFooter>

            {/* Decorative gradient accent */}
            <div
              className="absolute left-0 right-0 bottom-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: "linear-gradient(90deg, var(--brand-red), var(--accent-gold), var(--accent-blue))",
              }}
              aria-hidden
            />
          </Card>
        )
      })}
    </div>
  )
}
