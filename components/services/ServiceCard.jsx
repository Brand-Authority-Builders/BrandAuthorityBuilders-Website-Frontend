export default function ServiceCard({ title, desc, bullets }) {
  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{desc}</p>
      <ul className="text-sm text-gray-700 space-y-1">{bullets?.map((b, i) => (<li key={i}>• {b}</li>))}</ul>
    </div>
  )
}
