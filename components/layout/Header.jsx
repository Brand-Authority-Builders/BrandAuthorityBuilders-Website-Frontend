"use client"

import React, { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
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
          {/* <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold focus:outline-none"
            aria-label="Brand Authority Builders home"
          >
            <div
              className="flex items-center justify-center w-10 h-10 rounded-full text-white font-bold shadow-md"
              style={{ backgroundColor: "var(--brand-red)" }}
            >
              Brand Authority
            </div>

            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm" style={{ color: "var(--charcoal)" }}>
                Brand Authority Builders
              </span>
              <span className="text-xs" style={{ color: "var(--slate)" }}>
                SEO for US &amp; UK brands
              </span>
            </div>
          </Link> */}
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold focus:outline-none"
            aria-label="Brand Authority Builders home"
          >
            {/* Rectangular Logo */}
            <img
              src="/images/brandAuthority.png"
              alt="Brand Authority Builders Logo"
              className="h-10 w-auto object-contain"
            />

            {/* Text beside logo (optional) */}
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm" style={{ color: "var(--charcoal)" }}>
                Brand Authority Builders
              </span>
              <span className="text-xs" style={{ color: "var(--slate)" }}>
                SEO for US &amp; UK brand
              </span>
            </div>
          </Link>

          {/* Desktop nav — ml-auto pushes it to the right */}
          <nav
            className="hidden md:flex items-center gap-8 ml-auto"
            aria-label="Primary navigation"
          >
            <div className="flex items-center gap-6 text-sm">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-1 py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:rounded focus-visible:ring-2"
                  style={{ color: "var(--charcoal)" }}
                >
                  <span className="hover:text-[var(--brand-red)]">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              className="px-4 py-2 rounded-md text-sm font-medium transition inline-flex items-center justify-center"
              style={{
                border: "1px solid var(--brand-red)",
                color: "var(--brand-red)",
              }}
            >
              Book a Call
            </Link>
          </nav>

          {/* Mobile actions */}
          <div className="flex items-center md:hidden">
            <Link
              href="/contact"
              className="mr-3 px-3 py-2 rounded bg-[var(--brand-red)] text-white text-sm font-semibold shadow-sm"
            >
              Book
            </Link>

            <button
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((s) => !s)}
              className="p-2 rounded-md inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ boxShadow: "0 6px 18px rgba(13,24,41,0.06)" }}
            >
              <svg
                className={`h-6 w-6 transition-transform ${
                  mobileOpen ? "rotate-90" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "var(--charcoal)" }}
              >
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-down menu (unchanged) */}
      <div
        id="mobile-menu"
        className={`md:hidden origin-top transition-all duration-300 ease-in-out overflow-hidden ${
          mobileOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className="px-4 pt-4 pb-6 border-t bg-white/95 backdrop-blur"
          style={{ borderColor: "rgba(27,31,35,0.06)" }}
        >
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium transition hover:bg-gray-50"
                style={{ color: "var(--charcoal)" }}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block px-3 py-3 rounded-md text-base font-medium text-center"
              style={{
                border: "1px solid var(--brand-red)",
                color: "var(--brand-red)",
                background: "transparent",
              }}
            >
              Book a Call
            </Link>

            <div className="pt-3 text-xs" style={{ color: "var(--slate)" }}>
              Contact:{" "}
              <a
                href="mailto:hello@example.com"
                className="underline"
                style={{ color: "var(--charcoal)" }}
              >
                hello@example.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        a:focus,
        button:focus {
          outline: none;
          box-shadow: 0 0 0 4px rgba(211, 78, 78, 0.11);
          border-radius: 6px;
        }
      `}</style>
    </header>
  );
}
