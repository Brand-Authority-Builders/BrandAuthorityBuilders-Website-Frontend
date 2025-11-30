export default function Testimonial({ quote, name, role, company }) {
  return (
    <blockquote className="p-6 bg-[var(--brand-cream)] rounded-lg">
      <p className="italic">“{quote}”</p>
      <footer className="mt-3 text-sm font-semibold">{name} — <span className="font-normal">{role} @ {company}</span></footer>
    </blockquote>
  )
}
