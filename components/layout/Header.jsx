"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Header() {
  const [open, setOpen] = useState(false)
  const nav = [
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
  ]

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/85 border-b border-gray-200/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold focus:outline-none"
            aria-label="Brand Authority Builders home"
          >
            <img
              src="/images/brandAuthority.png"
              alt="Brand Authority Builders Logo"
              className="h-10 w-auto object-contain"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm" style={{ color: "var(--charcoal)" }}>
                Brand Authority Builders
              </span>
              <span className="text-xs" style={{ color: "var(--slate)" }}>
                SEO for US &amp; UK brand
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-8 ml-auto"
            aria-label="Primary navigation"
          >
            <div className="flex items-center gap-6 text-sm">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-1 py-1 text-sm font-medium transition-colors hover:text-[var(--brand-red)] focus:outline-none focus-visible:rounded focus-visible:ring-2"
                  style={{ color: "var(--charcoal)" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Button
              asChild
              variant="outline"
              className="border-[var(--brand-red)] text-[var(--brand-red)] hover:bg-[var(--brand-red)] hover:text-white"
            >
              <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">Book a Call</a>
            </Button>
          </nav>

          {/* Mobile actions */}
          <div className="flex items-center md:hidden gap-3">
            <Button
              asChild
              size="sm"
              className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
            >
              <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer">Book</a>
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-8">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-3 rounded-md text-base font-medium transition hover:bg-gray-100"
                      style={{ color: "var(--charcoal)" }}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button
                    asChild
                    variant="outline"
                    className="mt-4 border-[var(--brand-red)] text-[var(--brand-red)]"
                  >
                    <a href="https://calendly.com/raghunathsingh-brandauthoritybuilders/30min" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                      Book a Call
                    </a>
                  </Button>
                  <div className="pt-6 text-xs text-gray-500 border-t mt-4">
                    Contact:{" "}
                    <a
                      href="mailto:hello@example.com"
                      className="underline text-gray-700"
                    >
                      hello@example.com
                    </a>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
