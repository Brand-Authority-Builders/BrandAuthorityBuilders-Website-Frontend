"use client"

import React, { useState, useSyncExternalStore } from "react"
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
  // useSyncExternalStore: getServerSnapshot returns false (matches SSR),
  // getSnapshot reads localStorage on the client — no hydration mismatch.
  const loggedIn = useSyncExternalStore(
    () => () => {},
    () => !!localStorage.getItem('bab_access_token'),
    () => false
  )

  const nav = [
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Chrome Extension", href: "/linkedin-extension" },
  ]

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/85 border-b border-gray-200/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold focus:outline-none"
            aria-label="Brand Authority Builders home"
          >
            <img
              src="/images/brand-logo.png"
              alt="Brand Authority Builders Logo"
              className="h-16 sm:h-20 w-auto object-contain"
            />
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

            <Link
              href={loggedIn ? "/dashboard" : "/login"}
              className="relative px-1 py-1 text-sm font-medium transition-colors hover:text-[var(--brand-red)] focus:outline-none focus-visible:rounded focus-visible:ring-2"
              style={{ color: "var(--charcoal)" }}
            >
              {loggedIn ? "Dashboard" : "Login"}
            </Link>

            <Button
              asChild
              variant="outline"
              className="border-[var(--brand-red)] text-[var(--brand-red)] hover:bg-[var(--brand-red)] hover:text-white"
            >
              <a href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" target="_blank" rel="noopener noreferrer">Book a Call</a>
            </Button>
          </nav>

          {/* Mobile actions */}
          <div className="flex items-center md:hidden gap-3">
            <Button
              asChild
              size="sm"
              className="bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
            >
              <a href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" target="_blank" rel="noopener noreferrer">Book</a>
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
                  <Link
                    href={loggedIn ? "/dashboard" : "/login"}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-3 rounded-md text-base font-medium transition hover:bg-gray-100"
                    style={{ color: "var(--charcoal)" }}
                  >
                    {loggedIn ? "Dashboard" : "Login"}
                  </Link>

                  <Button
                    asChild
                    variant="outline"
                    className="mt-4 border-[var(--brand-red)] text-[var(--brand-red)]"
                  >
                    <a href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                      Book a Call
                    </a>
                  </Button>
                  <div className="pt-6 text-xs text-gray-500 border-t mt-4">
                    Contact:{" "}
                    <a
                      href="mailto:contact@brandauthoritybuilders.com"
                      className="underline text-gray-700"
                    >
                      contact@brandauthoritybuilders.com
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
