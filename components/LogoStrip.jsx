export default function LogoStrip({ logos = [] }) {
  return (
    <div className="flex flex-wrap gap-6 items-center justify-center py-6">
      {logos.length === 0 ? (
        Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-28 h-12 bg-gray-100 flex items-center justify-center text-xs text-gray-400 rounded">Brand {i+1}</div>
        ))
      ) : logos.map((l, i) => (
        <img key={i} src={l} alt={`logo-${i}`} className="h-12 object-contain" />
      ))}
    </div>
  )
}
