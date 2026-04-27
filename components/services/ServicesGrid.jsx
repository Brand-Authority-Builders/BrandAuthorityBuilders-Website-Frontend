'use client'
import { useState } from "react"
import Link from "next/link"
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search, TrendingUp, Monitor, Database, Chrome, Mail, X } from "lucide-react"

const services = [
  {
    id: 'seo',
    title: 'SEO',
    tag: '01',
    tagline: 'Rank #1, everywhere',
    description: "Rank #1 on search engines and get cited by LLMs to drive sustainable organic growth.",
    icon: Search,
    accent: '#D34E4E',
    wide: true,
    dialog: {
      title: 'SEO',
      body: [
        'Brand Authority Builders provides advanced SEO solutions that improve search rankings, expand digital authority, and ensure consistent visibility across traditional search engines and AI-powered discovery platforms.',
        'Some of our capabilities include Local SEO, E-commerce SEO, Technical SEO, On-Page Optimization, Content-Led SEO, Link Acquisition, and Generative Search Optimization.',
      ],
      cta: 'Get a free SEO consultation and strategy for your brand.',
    },
  },
  {
    id: 'b2b',
    title: 'B2B Lead Generation',
    tag: '02',
    tagline: 'Pipeline on demand',
    description: 'Generate high-quality B2B leads by combining high-intent data, advanced targeting, and GTM strategy.',
    icon: TrendingUp,
    accent: '#F2C14E',
    dialog: {
      title: 'B2B Lead Generation',
      body: [
        'We deliver data-driven B2B lead generation designed to scale pipeline and accelerate customer acquisition. Our approach focuses on identifying high-intent decision-makers and engaging them at the right moment.',
        'By combining high-intent data with go-to-market strategy and execution, we help revenue teams generate predictable, high-quality leads.',
      ],
    },
  },
  {
    id: 'web',
    title: 'Website Optimization',
    tag: '03',
    tagline: 'Convert more visitors',
    description: 'Get your brand website optimized by considering user behaviours and conversion paths.',
    icon: Monitor,
    accent: '#4C77FF',
    dialog: {
      title: 'Website Optimization',
      body: [
        'Brand Authority Builders provides advanced website optimization grounded in user research and modern web technologies.',
        'We enhance both new and existing websites by translating user behavior into intuitive UI/UX that drives engagement, performance, and results.',
      ],
    },
  },
  {
    id: 'daas',
    title: 'Data as a Service',
    tag: '04',
    tagline: 'Intent-led intelligence',
    description: 'Get continuously refreshed B2B data enriched with intent signals, firmographics, and behavioral insights.',
    icon: Database,
    accent: '#4ade80',
    dialog: {
      title: 'Data as a Service (DaaS)',
      body: [
        'Our Data as a Service provides high-quality, continuously refreshed B2B data enriched with real buying signals. We help revenue teams move beyond static lists by identifying accounts and contacts that show genuine intent to purchase.',
        'With firmographic, technographic, and behavioral insights, our data enables smarter targeting, prioritization, and personalization.',
      ],
    },
  },
  {
    id: 'extension',
    title: 'LinkedIn Chrome Extension',
    tag: '05',
    tagline: 'Prospect at the speed of thought',
    description: 'Real-time contact intelligence and intent signals directly inside LinkedIn.',
    icon: Chrome,
    accent: '#D34E4E',
    dialog: {
      title: 'LinkedIn Chrome Extension',
      body: [
        'Our proprietary LinkedIn Chrome extension gives sales and growth teams instant access to verified contact data and intent insights directly within LinkedIn. It removes manual research and tool switching from the prospecting process.',
        'Designed to be fast, simple, and free to start — it helps teams identify decision-makers, enrich profiles in real time, and export data seamlessly.',
      ],
    },
  },
  {
    id: 'contact',
    title: "Need something custom?",
    tag: '→',
    tagline: "Let's design a solution",
    description: "Contact us and we'll design a custom strategy tailored to your specific business needs.",
    icon: Mail,
    accent: '#ffffff',
    isContact: true,
    link: '/contact',
  },
]

export default function ServicesGrid() {
  const [openId, setOpenId] = useState(null)

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section header */}
        <div className="mb-14">
          <p className="text-[11px] font-display font-semibold tracking-[0.22em] text-[#D34E4E] uppercase mb-4">
            What we do
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070B14] leading-tight max-w-md">
              Services built for measurable growth
            </h2>
            <p className="text-[#4A4F57] max-w-sm text-sm leading-relaxed">
              Every engagement starts with a deep audit of your current position and a strategy built around your revenue goals — not vanity metrics.
            </p>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((svc) => {
            const Icon = svc.icon

            if (svc.isContact) {
              return (
                <Link
                  key={svc.id}
                  href={svc.link}
                  className="group relative rounded-2xl border border-gray-100 bg-[#F9FAFB] hover:border-[#D34E4E]/30 hover:bg-[#FBECEC]/40 p-7 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex flex-col"
                >
                  <ServiceCardInner svc={svc} Icon={Icon} />
                </Link>
              )
            }

            return (
              <Dialog
                key={svc.id}
                open={openId === svc.id}
                onOpenChange={(open) => setOpenId(open ? svc.id : null)}
              >
                <DialogTrigger asChild>
                  <div
                    className={`group relative rounded-2xl border border-gray-100 bg-[#F9FAFB] hover:border-[#D34E4E]/25 p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer flex flex-col ${svc.wide ? 'lg:col-span-2' : ''}`}
                    style={{ '--svc-accent': svc.accent }}
                  >
                    {/* Glow on hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ background: `radial-gradient(ellipse at 50% 0%, ${svc.accent}08 0%, transparent 70%)` }}
                    />
                    <ServiceCardInner svc={svc} Icon={Icon} />
                  </div>
                </DialogTrigger>

                <DialogContent className="sm:max-w-[560px] bg-white border-gray-100 rounded-2xl p-0 overflow-hidden">
                  <div className="p-7">
                    <DialogHeader>
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ background: `${svc.accent}15` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: svc.accent }} />
                        </div>
                        <DialogTitle className="text-xl font-display font-bold text-[#070B14]">
                          {svc.dialog.title}
                        </DialogTitle>
                      </div>
                      <DialogDescription asChild>
                        <div className="space-y-3">
                          {svc.dialog.body.map((p, i) => (
                            <p key={i} className="text-[#4A4F57] leading-relaxed text-sm">{p}</p>
                          ))}
                          {svc.dialog.cta && (
                            <p className="font-semibold text-[#D34E4E] pt-1 text-sm">{svc.dialog.cta}</p>
                          )}
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                  </div>
                  <div className="px-7 pb-7 flex gap-3">
                    <a
                      href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D34E4E] text-white text-sm font-semibold hover:bg-[#B73636] transition-colors"
                    >
                      Book a Call
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => setOpenId(null)}
                      className="px-5 py-2.5 rounded-full border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </DialogContent>
              </Dialog>
            )
          })}
        </div>

      </div>
    </section>
  )
}

function ServiceCardInner({ svc, Icon }) {
  return (
    <>
      {/* Top row: icon + tag */}
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${svc.accent}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: svc.accent }} />
        </div>
        <span className="text-xs font-display font-bold text-gray-300 tracking-widest">{svc.tag}</span>
      </div>

      {/* Content */}
      <div className="flex-1">
        <p className="text-[10px] font-medium tracking-widest text-gray-400 uppercase mb-2">{svc.tagline}</p>
        <h3 className="text-xl font-display font-bold text-[#070B14] mb-3 leading-tight">{svc.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{svc.description}</p>
      </div>

      {/* CTA */}
      <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200"
        style={{ color: svc.accent === '#ffffff' ? '#D34E4E' : svc.accent }}>
        {svc.isContact ? 'Get in touch' : 'Learn more'}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${svc.accent}, transparent)` }}
      />
    </>
  )
}
