// components/trust/TrustStrip.jsx
'use client'
import { useEffect, useRef } from 'react'
import { Card } from "@/components/ui/card"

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
      <div 
        ref={ref} 
        className="flex items-center justify-center gap-8 py-6 px-4 overflow-x-auto scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {logos.map((l, i) => (
          <Card 
            key={i} 
            className="flex-shrink-0 h-24 w-40 flex items-center justify-center bg-white border-gray-200 hover:shadow-lg transition-all p-4"
          >
            <img 
              src={l} 
              alt={`Partner logo ${i + 1}`} 
              className="max-h-16 max-w-full object-contain grayscale hover:grayscale-0 transition-all" 
            />
          </Card>
        ))}
      </div>
    </div>
  )
}
