'use client'

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowRight, Search, TrendingUp, Monitor, Database, Chrome, Mail } from "lucide-react"

const services = [
  {
    id: 'seo',
    title: 'SEO',
    description: "Rank #1 on search engines and get cited by LLM's to drive sustainable organic growth.",
    icon: Search,
    dialogContent: {
      title: 'SEO',
      description: 'Brand Authority Builders provides advanced SEO solutions that improve search rankings, expand digital authority, and ensure consistent visibility across traditional search engines and AI-powered discovery platforms.',
      capabilities: 'Some of our capabilities include Local SEO, E-commerce SEO, Technical SEO, On-Page Optimization, Content-Led SEO, Link Acquisition, and Generative Search Optimization.',
      cta: 'Get a free SEO consultation and strategy for your brand.'
    }
  },
  {
    id: 'b2b-lead-generation',
    title: 'B2B Lead Generation',
    description: 'Generate high-quality B2B leads by combining high-intent data, advanced targeting, and GTM strategy.',
    icon: TrendingUp,
    dialogContent: {
      title: 'B2B Lead Generation',
      description: [
        'We deliver data-driven B2B lead generation designed to scale pipeline and accelerate customer acquisition. Our approach focuses on identifying high-intent decision-makers and engaging them at the right moment with relevant, targeted outreach.',
        'By combining high-intent data with go-to-market strategy and execution, we help revenue teams generate predictable, high-quality leads. This ensures outreach is efficient, conversion rates improve, and sales teams spend time on opportunities that matter.'
      ],
      capabilities: '',
      cta: ''
    }
  },
  {
    id: 'website-optimization',
    title: 'Website Optimization',
    description: 'Get your brand website optimized by considering user behaviours and conversion paths.',
    icon: Monitor,
    dialogContent: {
      title: 'Website Optimization',
      description: [
        'Brand Authority Builders provides advanced website optimization grounded in user research and modern web technologies.',
        'We enhance both new and existing websites by translating user behavior into intuitive UI/UX that drives engagement, performance, and results.'
      ],
      capabilities: '',
      cta: ''
    }
  },
  {
    id: 'daas',
    title: 'Data as a Service (DaaS)',
    description: 'Get continuously refreshed B2B data enriched with intent signals, firmographics, and behavioral insights.',
    icon: Database,
    dialogContent: {
      title: 'Data as a Service (DaaS)',
      description: [
        'Our Data as a Service provides high-quality, continuously refreshed B2B data enriched with real buying signals. We help revenue teams move beyond static lists by identifying accounts and contacts that show genuine intent to purchase.',
        'With firmographic, technographic, and behavioral insights, our data enables smarter targeting, prioritization, and personalization. This allows teams to reduce wasted outreach, shorten sales cycles, and engage prospects with confidence.'
      ],
      capabilities: '',
      cta: ''
    }
  },
  {
    id: 'linkedin-extension',
    title: 'LinkedIn Chrome Extension',
    description: 'Our LinkedIn Chrome extension delivers real-time contact intelligence and intent signals directly inside LinkedIn.',
    icon: Chrome,
    dialogContent: {
      title: 'LinkedIn Chrome Extension',
      description: [
        'Our proprietary LinkedIn Chrome extension gives sales and growth teams instant access to verified contact data and intent insights directly within LinkedIn. It removes manual research and tool switching from the prospecting process.',
        'Designed to be fast, simple, and free to start, the extension helps teams identify decision-makers, enrich profiles in real time, and export data seamlessly. This makes everyday prospecting more efficient and significantly improves response rates.'
      ],
      capabilities: '',
      cta: ''
    }
  },
  {
    id: 'contact',
    title: "Didn't find the service you were looking for?",
    description: "Contact us and we'll help you design a custom solution tailored to your specific business needs.",
    icon: Mail,
    link: '/contact',
    isContact: true
  }
]

export default function ServicesGrid() {
  const [openDialog, setOpenDialog] = useState(null)

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
      {services.map((service) => {
        const Icon = service.icon
        
        // If it's the contact card, render with Link
        if (service.isContact) {
          return (
            <Card
              key={service.id}
              className="group relative overflow-hidden transition-all hover:shadow-xl hover:scale-[1.02] border-gray-200 hover:border-[var(--brand-red)]/30"
            >
              <CardHeader>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                  }}
                >
                  <Icon 
                    className="w-6 h-6 text-[var(--brand-red)] transition-transform group-hover:rotate-12" 
                    strokeWidth={2}
                  />
                </div>
                <CardTitle className="text-xl font-semibold tracking-tight">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex items-center justify-between">
                <Button
                  asChild
                  variant="ghost"
                  className="text-[var(--brand-red)] hover:text-[var(--brand-red-dark)] p-0 h-auto font-medium group/btn"
                >
                  <Link href={service.link}>
                    Contact us
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </CardFooter>

              {/* Decorative gradient accent */}
              <div
                className="absolute left-0 right-0 bottom-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: "linear-gradient(90deg, var(--brand-red), var(--accent-gold), var(--accent-blue))",
                }}
                aria-hidden
              />
            </Card>
          )
        }

        // Regular service cards with dialog
        return (
          <Dialog key={service.id} open={openDialog === service.id} onOpenChange={(open) => setOpenDialog(open ? service.id : null)}>
            <Card
              className="group relative overflow-hidden transition-all hover:shadow-xl hover:scale-[1.02] border-gray-200 hover:border-[var(--brand-red)]/30"
            >
              <CardHeader>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, var(--brand-red-soft) 0%, var(--mist) 100%)",
                  }}
                >
                  <Icon 
                    className="w-6 h-6 text-[var(--brand-red)] transition-transform group-hover:rotate-12" 
                    strokeWidth={2}
                  />
                </div>
                <CardTitle className="text-xl font-semibold tracking-tight">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex items-center justify-between">
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-[var(--brand-red)] hover:text-[var(--brand-red-dark)] p-0 h-auto font-medium group/btn"
                  >
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </DialogTrigger>
              </CardFooter>

              {/* Decorative gradient accent */}
              <div
                className="absolute left-0 right-0 bottom-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: "linear-gradient(90deg, var(--brand-red), var(--accent-gold), var(--accent-blue))",
                }}
                aria-hidden
              />
            </Card>

            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-[var(--brand-red)]">
                  {service.dialogContent.title}
                </DialogTitle>
                <DialogDescription className="text-base pt-4 space-y-4">
                  {Array.isArray(service.dialogContent.description) ? (
                    service.dialogContent.description.map((paragraph, idx) => (
                      <p key={idx} className="text-gray-700 leading-relaxed">
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p className="text-gray-700 leading-relaxed">
                      {service.dialogContent.description}
                    </p>
                  )}
                  {service.dialogContent.capabilities && (
                    <p className="text-gray-700 leading-relaxed">
                      {service.dialogContent.capabilities}
                    </p>
                  )}
                  {service.dialogContent.cta && (
                    <p className="font-semibold text-[var(--brand-red)] pt-2">
                      {service.dialogContent.cta}
                    </p>
                  )}
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setOpenDialog(null)}
                >
                  Close
                </Button>
                <Button
                  asChild
                  className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
                >
                  <a href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" target="_blank" rel="noopener noreferrer">
                    Book a Call
                  </a>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )
      })}
    </div>
  )
}
