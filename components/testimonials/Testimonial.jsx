import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export default function Testimonial({ quote, name, role, company }) {
  // Get initials for avatar
  const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '??'
  
  return (
    <Card className="relative overflow-hidden border-gray-200 hover:shadow-lg transition-all">
      {/* Quote icon decoration */}
      <div className="absolute top-4 right-4 opacity-10">
        <Quote className="w-16 h-16 text-[var(--brand-red)]" />
      </div>
      
      <CardContent className="p-6">
        <blockquote className="relative">
          <p className="text-gray-700 italic leading-relaxed mb-6">
            &ldquo;{quote}&rdquo;
          </p>
          
          <footer className="flex items-center gap-3 mt-4">
            <Avatar className="w-10 h-10 border-2 border-[var(--brand-red-soft)]">
              <AvatarFallback className="bg-[var(--brand-red-soft)] text-[var(--brand-red)] font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            
            <div>
              <div className="font-semibold text-sm text-gray-900">{name}</div>
              <div className="text-xs text-gray-600">
                {role} @ {company}
              </div>
            </div>
          </footer>
        </blockquote>
      </CardContent>
    </Card>
  )
}
