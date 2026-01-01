import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Globe, BarChart3, Wrench, Target } from "lucide-react"

export default function WhyChooseUs() {
  const items = [
    {
      title: "Global Timezone Support",
      desc: "We have team globally, ensuring smooth communication and faster execution in every time zone.",
      icon: Globe,
      badge: "24/7",
    },
    {
      title: "Transparent Reporting",
      desc: "Weekly updates, monthly strategy calls, dashboards, and clear KPI tracking.",
      icon: BarChart3,
      badge: "Weekly",
    },
    {
      title: "Expertise in every digital industry",
      desc: "We have individual experts for each digital industry like SEO, B2B Lead Generation, Website Optimization. ",
      icon: Wrench,
      badge: "Expert",
    },
    {
      title: "ROI-First Execution",
      desc: "Everything is prioritized by impact—no fluff, no filler deliverables.",
      icon: Target,
      badge: "Results",
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-6 mt-16">
      <div className="text-center mb-12">
        <Badge 
          variant="secondary" 
          className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
        >
          Why Choose Us
        </Badge>
        <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--charcoal)" }}>
          Why Choose Us
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg" style={{ color: "var(--slate)" }}>
        A performance-driven digital marketing agency trusted by brands globally.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {items.map((item, i) => {
          const Icon = item.icon
          return (
            <Card
              key={i}
              className="group relative overflow-hidden transition-all hover:shadow-lg hover:scale-[1.02] border-gray-200"
              aria-labelledby={`why-${i}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                    style={{
                      background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                    }}
                  >
                    <Icon 
                      className="w-6 h-6 text-[var(--brand-red)]" 
                      strokeWidth={2}
                    />
                  </div>
                  <Badge 
                    variant="outline" 
                    className="text-xs border-[var(--brand-red)] text-[var(--brand-red)]"
                  >
                    {item.badge}
                  </Badge>
                </div>
                <CardTitle id={`why-${i}`} className="text-xl font-semibold">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </CardContent>

              {/* Decorative gradient accent */}
              <div
                className="absolute left-0 right-0 bottom-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: "linear-gradient(90deg, var(--brand-red), var(--accent-gold))",
                }}
                aria-hidden
              />
            </Card>
          )
        })}
      </div>
    </section>
  )
}
