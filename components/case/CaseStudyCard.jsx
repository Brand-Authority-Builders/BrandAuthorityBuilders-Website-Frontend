// components/case/CaseStudyCard.jsx
import { useEffect, useRef } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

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
    <Card className="group hover:shadow-xl transition-all border-gray-200 hover:border-[var(--brand-red)]/30">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge 
            variant="secondary" 
            className="bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
          >
            <TrendingUp className="w-3 h-3 mr-1" />
            Case Study
          </Badge>
          <div 
            ref={ref} 
            className="text-2xl font-bold text-[var(--brand-red)]"
          >
            {data.metric}
          </div>
        </div>
        <CardTitle className="text-xl">{data.title}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-gray-600 leading-relaxed">
          {data.excerpt || "Short summary of the problem and approach. Charts are displayed on interaction."}
        </p>
      </CardContent>
      
      <CardFooter>
        <Button 
          variant="outline" 
          className="w-full group-hover:bg-[var(--brand-red)] group-hover:text-white group-hover:border-[var(--brand-red)] transition-all"
        >
          View case study
        </Button>
      </CardFooter>
    </Card>
  )
}
