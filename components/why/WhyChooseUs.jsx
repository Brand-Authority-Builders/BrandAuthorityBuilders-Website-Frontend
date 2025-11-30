// components/why/WhyChooseUs.jsx

export default function WhyChooseUs() {
  const items = [
    {
      title: "US/UK Timezone Support",
      desc: "We operate in both US & UK hours, ensuring smooth communication and faster execution.",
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
    <section className="max-w-6xl mx-auto px-6 mt-20">
      <h2 className="text-3xl font-bold text-center">Why Choose Us</h2>
      <p className="text-gray-600 text-center max-w-xl mx-auto mt-3">
        A performance-driven SEO team trusted by US & UK brands. Here’s why clients prefer us.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {items.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-gray-700 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
