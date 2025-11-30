// import Link from 'next/link'

// export default function ServicesGrid({ services = [] }) {
//   return (
//     <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10">
//       {services.map((s) => (
//         <Link
//           key={s.slug}
//           href={`/services/${s.slug}`}
//           className="group block rounded-2xl border border-gray-200 bg-white p-7 shadow-sm
//                      transition hover:shadow-lg hover:border-[var(--brand-red)]/40"
//         >
//           {/* Icon / Badge */}
//           <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center
//                           text-gray-500 group-hover:bg-[var(--brand-red)] group-hover:text-white
//                           transition mb-4">
//             {s.icon ? s.icon : <span className="text-xl">★</span>}
//           </div>

//           <h3 className="text-xl font-semibold tracking-tight group-hover:text-[var(--brand-red)] transition">
//             {s.title}
//           </h3>

//           <p className="mt-3 text-sm text-gray-600 leading-relaxed">
//             {s.short}
//           </p>

//           {/* Footer */}
//           <div className="mt-5 flex items-center justify-between text-sm">
//             <span className="font-medium text-[var(--brand-red)] group-hover:underline">
//               Learn more →
//             </span>

//             {s.timeline && (
//               <span className="text-[11px] text-gray-400">
//                 {s.timeline}
//               </span>
//             )}
//           </div>
//         </Link>
//       ))}
//     </div>
//   )
// }

import Link from "next/link"

export default function ServicesGrid({ services = [] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-12">
      {services.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}`}
          className="group relative block rounded-2xl border bg-white p-7 shadow-sm transition
                     hover:shadow-brand-lg hover:border-[var(--brand-red)]/30"
          style={{ borderColor: "rgba(27,31,35,0.06)" }}
        >
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all"
            style={{
              background: "var(--mist)",
              color: "var(--slate)",
            }}
          >
            {s.icon ? (
              <span className="group-hover:text-white transition">{s.icon}</span>
            ) : (
              <span className="text-xl group-hover:text-white transition">★</span>
            )}
          </div>

          {/* Title */}
          <h3
            className="text-xl font-semibold tracking-tight transition-colors"
            style={{ color: "var(--charcoal)" }}
          >
            {s.title}
          </h3>

          {/* Description */}
          <p
            className="mt-3 text-sm leading-relaxed transition-colors"
            style={{ color: "var(--slate)" }}
          >
            {s.short}
          </p>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between text-sm">
            <span
              className="font-medium transition-colors group-hover:underline"
              style={{ color: "var(--brand-red)" }}
            >
              Learn more →
            </span>

            {s.timeline && (
              <span className="text-[11px]" style={{ color: "var(--slate)" }}>
                {s.timeline}
              </span>
            )}
          </div>

          {/* premium gradient underline accent */}
          <div
            className="absolute left-6 right-6 bottom-4 h-[2px] rounded-full opacity-30 transition-opacity group-hover:opacity-60"
            style={{
              background:
                "linear-gradient(90deg, var(--brand-red), var(--accent-gold), var(--accent-blue))",
            }}
            aria-hidden
          />
        </Link>
      ))}
    </div>
  )
}
