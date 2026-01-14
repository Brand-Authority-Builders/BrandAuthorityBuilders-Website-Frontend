'use client'

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowRight, Search, TrendingUp, Monitor, Share2, Mail } from "lucide-react"

const services = [
  {
    id: 'seo',
    title: 'SEO',
    description: "Rank #1 on search engines and get cited by LLM's",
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
    description: 'Get more leads with DaaS, High intent DaaS, and Go-To-Market (GTM) strategy',
    icon: TrendingUp,
    dialogContent: {
      title: 'B2B Lead Generation',
      description: 'Brand Authority Builders provides data-driven B2B lead generation designed to scale pipeline and accelerate customer acquisition.',
      capabilities: 'Our capabilities include Data as a Service, high-intent audience data, go-to-market strategy, and a proprietary LinkedIn contact-intelligence Chrome extension available free to get started.',
      cta: ''
    }
  },
  {
    id: 'website-optimization',
    title: 'Website Optimization',
    description: 'Get your brand website optimized by considering user behaviours',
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
    id: 'social-media',
    title: 'Social Media',
    description: 'Get more traction from your social media',
    icon: Share2,
    dialogContent: {
      title: 'Social Media',
      description: ['Brand Authority Builders provides end-to-end social media solutions that strengthen brand positioning and accelerate audience growth.', 'By combining creative execution with analytics and behavioral insights, we ensure your social channels drive engagement, trust, and business impact.'],
      capabilities: '',
      cta: ''
    }
  },
  {
    id: 'contact',
    title: "Didn't find the service you were looking for?",
    description: "Contact us and we'll help you",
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
