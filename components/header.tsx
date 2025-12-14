"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Radar } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo with radar pulse animation */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Radar className="h-8 w-8 text-primary radar-pulse" />
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full radar-pulse" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
              Airdrop Radar
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link href="/what-is-new" className="text-foreground hover:text-primary transition-colors font-medium">
              What's New
            </Link>
            <Link href="#features" className="text-foreground hover:text-primary transition-colors font-medium">
              Features
            </Link>
          </nav>

          {/* CTA Button */}
          <Button className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:scale-105 hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 text-white font-semibold px-6">
            Get Airdrop Radar Cloud
          </Button>
        </div>
      </div>
    </header>
  )
}
