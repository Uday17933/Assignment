"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <span className="text-xl font-bold text-foreground">Autobotwa</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-foreground/70 hover:text-foreground transition">
            Features
          </Link>
          <Link href="#highlights" className="text-foreground/70 hover:text-foreground transition">
            Highlights
          </Link>
          <Link href="#pricing" className="text-foreground/70 hover:text-foreground transition">
            Pricing
          </Link>
          <Link href="#contact" className="text-foreground/70 hover:text-foreground transition">
            Contact
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="outline">Sign In</Button>
          <Button>Get Started</Button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border px-4 py-4 space-y-4">
          <Link href="#features" className="block text-foreground/70 hover:text-foreground">
            Features
          </Link>
          <Link href="#highlights" className="block text-foreground/70 hover:text-foreground">
            Highlights
          </Link>
          <Link href="#pricing" className="block text-foreground/70 hover:text-foreground">
            Pricing
          </Link>
          <Link href="#contact" className="block text-foreground/70 hover:text-foreground">
            Contact
          </Link>
          <div className="flex flex-col gap-2 pt-4">
            <Button variant="outline" className="w-full bg-transparent">
              Sign In
            </Button>
            <Button className="w-full">Get Started</Button>
          </div>
        </div>
      )}
    </header>
  )
}
