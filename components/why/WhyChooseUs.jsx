import { CheckCircle } from "lucide-react"

export default function WhyChooseUs() {
  const items = [
    {
      title: "Global Timezone Support",
      desc: "We have team globally, ensuring smooth communication and faster execution in every time zone.",
    },
    {
      title: "Transparent Reporting",
      desc: "Weekly updates, monthly strategy calls, dashboards, and clear KPI tracking.",
    },
    {
      title: "Technical + Content Expertise",
      desc: "We fix technical bottlenecks, build authority, and optimize content for AEO/GEO.",
    },
    {
      title: "ROI-First Execution",
      desc: "Everything is prioritized by impact—no fluff, no filler deliverables.",
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-6 mt-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-center" style={{ color: "var(--charcoal)" }}>
        Why Choose Us
      </h2>

      <p className="mt-4 text-center max-w-2xl mx-auto text-lg" style={{ color: "var(--slate)" }}>
        A performance-driven SEO agency trusted by brands globally.
      </p>

      {/* wrapper with subtle background */}
      <div
        className="mt-12 rounded-3xl p-6 sm:p-10"
        style={{
          background: "linear-gradient(180deg, rgba(247,248,250,1) 0%, rgba(255,255,255,1) 100%)",
          border: "1px solid rgba(15,23,32,0.04)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <article
              key={i}
              className="card p-5 sm:p-6 transition-shadow hover:shadow-md flex flex-col sm:flex-row gap-4"
              aria-labelledby={`why-${i}`}
            >
              {/* Icon: stacked on mobile, left-aligned on desktop */}
              <div className="flex-shrink-0 flex items-start sm:items-center justify-center">
                <CheckCircle
                  className="text-[var(--brand-red)]"
                  aria-hidden="true"
                  // Tailwind-style sizing via className works with lucide-react
                  // small on mobile, slightly larger on sm+
                  size={24}
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <h3 id={`why-${i}`} className="text-lg sm:text-xl font-semibold" style={{ color: "var(--charcoal)" }}>
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* prefer reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .card { transition: none !important; }
        }

        /* slightly increase icon size on larger screens */
        @media (min-width: 640px) {
          svg[aria-hidden="true"] { width: 28px; height: 28px; }
        }
      `}</style>
    </section>
  )
}
