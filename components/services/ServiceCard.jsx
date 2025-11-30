// export default function ServiceCard({ title, desc, bullets }) {
//   return (
//     <div className="border rounded-lg p-6 bg-white shadow-sm">
//       <h3 className="text-lg font-semibold mb-2">{title}</h3>
//       <p className="text-sm text-gray-600 mb-4">{desc}</p>
//       <ul className="text-sm text-gray-700 space-y-1">{bullets?.map((b, i) => (<li key={i}>• {b}</li>))}</ul>
//     </div>
//   )
// }

export default function ServiceCard({ title, desc, bullets = [], icon }) {
  return (
    <div
      className="border rounded-2xl p-6 bg-white shadow-sm hover:shadow-md 
                 hover:border-[var(--brand-red)]/40 transition group"
    >
      {/* Icon Slot */}
      {icon && (
        <div
          className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center
                     bg-gray-100 text-gray-500 group-hover:bg-[var(--brand-red)]
                     group-hover:text-white transition"
        >
          {icon}
        </div>
      )}

      <h3 className="text-xl font-semibold tracking-tight group-hover:text-[var(--brand-red)] transition">
        {title}
      </h3>

      <p className="text-sm text-gray-600 mt-2 leading-relaxed">
        {desc}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-gray-700">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2 items-start">
            <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-[var(--brand-red)] opacity-70 
                             group-hover:opacity-100 transition"></span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
