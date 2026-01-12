"use client"

import Link from "next/link"
import { useState } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-[var(--color-background)]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">HS</span>
            </div>
            <span className="font-bold text-lg text-white hidden sm:inline">CyberShield HER</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-[var(--color-text-secondary)] hover:text-white transition">
              Home
            </Link>
            <Link href="/detector" className="text-[var(--color-text-secondary)] hover:text-white transition">
              Detector
            </Link>
            <Link href="/how-it-works" className="text-[var(--color-text-secondary)] hover:text-white transition">
              How It Works
            </Link>
            <Link href="/about" className="text-[var(--color-text-secondary)] hover:text-white transition">
              About
            </Link>
          </div>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-[var(--color-brand-primary)] to-[var(--color-accent-bright)] hover:opacity-90 transition text-white px-6 py-2 rounded-lg font-semibold hidden sm:block">
            Get Started
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-[var(--color-text-secondary)] hover:text-white transition px-4 py-2">
              Home
            </Link>
            <Link
              href="/detector"
              className="block text-[var(--color-text-secondary)] hover:text-white transition px-4 py-2"
            >
              Detector
            </Link>
            <Link
              href="/how-it-works"
              className="block text-[var(--color-text-secondary)] hover:text-white transition px-4 py-2"
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className="block text-[var(--color-text-secondary)] hover:text-white transition px-4 py-2"
            >
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
