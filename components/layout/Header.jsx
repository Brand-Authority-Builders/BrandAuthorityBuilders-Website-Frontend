"use client"
import React, { useState, useEffect, useSyncExternalStore } from "react"
import Link from "next/link"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const loggedIn = useSyncExternalStore(
    () => () => {},
    () => !!localStorage.getItem('bab_access_token'),
    () => false
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = [
    { label: "Services",       href: "/services" },
    { label: "Case Studies",   href: "/case-studies" },
    { label: "About",          href: "/about" },
    { label: "Extension",      href: "/linkedin-extension" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#070B14]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_32px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">

          {/* ── Brand ── */}
          <Link href="/" className="flex items-center group shrink-0" aria-label="Brand Authority Builders home">
            <img
              src="/images/brand-logo.png"
              alt="Brand Authority Builders"
              className="h-9 sm:h-11 w-auto object-contain brightness-0 invert transition-opacity group-hover:opacity-80"
            />
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Primary navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-[13px] font-medium tracking-wide text-white/55 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/[0.05]"
              >
                {item.label}
              </Link>
            ))}
            {loggedIn && (
              <Link
                href="/dashboard"
                className="px-4 py-2 text-[13px] font-medium tracking-wide text-white/55 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/[0.05]"
              >
                Dashboard
              </Link>
            )}
          </nav>

          {/* ── Desktop CTAs ── */}
          <div className="hidden md:flex items-center gap-3">
            {!loggedIn && (
              <Link
                href="/login"
                className="text-[13px] font-medium text-white/40 hover:text-white/80 transition-colors px-3 py-1.5"
              >
                Sign in
              </Link>
            )}
            <a
              href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D34E4E] text-white text-[13px] font-semibold hover:bg-[#B73636] transition-all duration-200 animate-pulse-red hover:[animation:none]"
            >
              Book a Call
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* ── Mobile ── */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#D34E4E] text-white text-xs font-semibold"
            >
              Book
            </a>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 rounded-lg text-white/55 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-[#0D1220] border-white/[0.06] p-0">
                <div className="flex flex-col h-full p-6">
                  <div className="flex items-center justify-between mb-10">
                    <img
                      src="/images/brand-logo.png"
                      alt="BAB"
                      className="h-8 w-auto brightness-0 invert"
                    />
                    <button
                      onClick={() => setOpen(false)}
                      className="text-white/35 hover:text-white transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-1 flex-1">
                    {nav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="px-4 py-3.5 rounded-xl text-base font-medium text-white/65 hover:text-white hover:bg-white/[0.05] transition-all"
                      >
                        {item.label}
                      </Link>
                    ))}
                    {loggedIn && (
                      <Link
                        href="/dashboard"
                        onClick={() => setOpen(false)}
                        className="px-4 py-3.5 rounded-xl text-base font-medium text-white/65 hover:text-white hover:bg-white/[0.05] transition-all"
                      >
                        Dashboard
                      </Link>
                    )}
                  </nav>

                  <div className="border-t border-white/[0.06] pt-6 mt-6 space-y-3">
                    <a
                      href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#D34E4E] text-white font-semibold text-sm"
                    >
                      Book a Strategy Call
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <p className="text-xs text-white/25 text-center">
                      contact@brandauthoritybuilders.com
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  )
}
