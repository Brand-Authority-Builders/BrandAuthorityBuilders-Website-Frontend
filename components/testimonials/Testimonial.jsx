export default function Testimonial({ quote, name, role, company }) {
  const initials = name
    ? name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  return (
    <div
      className="group relative rounded-2xl border border-white/[0.07] p-7 transition-all duration-300 hover:border-white/[0.13] hover:-translate-y-0.5"
      style={{ background: 'rgba(13,18,32,0.6)' }}
    >
      {/* Large decorative quote */}
      <div
        className="absolute top-4 right-5 font-display font-extrabold text-8xl leading-none select-none pointer-events-none"
        style={{ color: 'rgba(211,78,78,0.10)' }}
        aria-hidden
      >
        &ldquo;
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-3.5 h-3.5 text-[#F2C14E]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      <blockquote className="text-white/65 text-sm leading-relaxed mb-6">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <footer className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-display font-bold text-white shrink-0"
          style={{ background: 'linear-gradient(135deg, #D34E4E, #B73636)' }}
        >
          {initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{name}</div>
          <div className="text-xs text-white/35">
            {role}{role && company ? ' · ' : ''}{company}
          </div>
        </div>
      </footer>
    </div>
  )
}
