import { ArrowRight } from "lucide-react"

export default function ServiceCard({ title, desc, bullets = [], icon, accent = '#D34E4E', tag, tagline, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group relative rounded-2xl border border-gray-100 bg-[#F9FAFB] hover:border-[#D34E4E]/25 p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer flex flex-col"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${accent}08 0%, transparent 70%)` }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-6">
        {icon && (
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ background: `${accent}15` }}
          >
            <span style={{ color: accent }}>{icon}</span>
          </div>
        )}
        {tag && (
          <span className="text-xs font-display font-bold text-gray-300 tracking-widest">{tag}</span>
        )}
      </div>

      <div className="flex-1">
        {tagline && (
          <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-2">{tagline}</p>
        )}
        <h3 className="text-xl font-display font-bold text-[#070B14] mb-3 leading-tight group-hover:text-[#D34E4E] transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>

        {bullets.length > 0 && (
          <ul className="mt-4 space-y-2">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-500">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: accent }}
                />
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        className="mt-6 flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200"
        style={{ color: accent }}
      >
        Learn more
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
      />
    </div>
  )
}
