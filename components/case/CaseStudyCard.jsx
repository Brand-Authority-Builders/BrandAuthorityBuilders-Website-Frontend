// components/case/CaseStudyCard.jsx
import { useEffect, useRef } from 'react'

export default function CaseStudyCard({ data }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // small faux-animation: count up metric (client only)
    let num = 0
    const target = parseInt(data.metric.replace(/\D/g, '')) || 100
    const id = setInterval(() => {
      num += Math.ceil(target / 20)
      if (num >= target) {
        num = target
        clearInterval(id)
      }
      el.textContent = `+${num}%`
    }, 60)
    return () => clearInterval(id)
  }, [data.metric])
  return (
    <article className="border rounded-lg p-4 bg-white shadow-sm">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold">{data.title}</h3>
        <div ref={ref} className="text-xl font-bold text-[var(--brand-red)]">{data.metric}</div>
      </div>
      <p className="text-sm text-gray-600 mt-2">Short summary of the problem and approach. Charts are displayed on interaction.</p>
      <div className="mt-3">
        <button className="text-sm px-3 py-1 rounded border">View case study</button>
      </div>
    </article>
  )
}
