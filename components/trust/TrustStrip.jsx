// components/trust/TrustStrip.jsx
'use client' // optional comment for clarity; pages router doesn't interpret this but library code will run on client.
import { useEffect, useRef } from 'react'

export default function TrustStrip({ logos = [] }) {
  const ref = useRef()
  useEffect(() => {
    // very small client-only behavior: simple auto-scroll
    let el = ref.current
    if (!el) return
    let pos = 0
    const id = setInterval(() => {
      pos = (pos + 1) % (logos.length * 200)
      el.scrollLeft = pos
    }, 2500)
    return () => clearInterval(id)
  }, [logos])
  return (
    <div className="overflow-hidden">
      <div ref={ref} className="flex gap-6 py-4 px-2">
        {logos.map((l, i) => (
          <div key={i} className="w-32 h-12 flex items-center justify-center bg-white border rounded">
            <img src={l} alt={`logo-${i}`} className="max-h-8 object-contain" />
          </div>
        ))}
      </div>
    </div>
  )
}
