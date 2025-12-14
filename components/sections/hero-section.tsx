"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

const floatingTokens = [
  { name: "$EIGEN", value: "$2,400+", color: "from-blue-500 to-cyan-500", delay: 0 },
  { name: "$ARB", value: "1.1B tokens", color: "from-blue-400 to-blue-600", delay: 0.2 },
  { name: "$ZK", value: "3.6B airdrop", color: "from-purple-400 to-purple-600", delay: 0.4 },
  { name: "$SCR", value: "Available now", color: "from-orange-400 to-red-500", delay: 0.6 },
  { name: "$STRK", value: "Claim today", color: "from-pink-400 to-purple-500", delay: 0.8 },
]

export function HeroSection() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => (prev < 127543 ? prev + Math.floor(Math.random() * 100) : 127543))
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Hero content */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Live Airdrop Scanner</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
              Never Miss a Crypto{" "}
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
                Airdrop Again
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              Automatically scan your wallet across 18+ networks. Find unclaimed tokens worth thousands — EIGEN, ARB,
              ZK, SCR and more.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:scale-105 hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all duration-300 text-white font-semibold px-8 py-6 text-lg group"
              >
                Get Airdrop Radar Cloud
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Live counter */}
            <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400">
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm">
                  <span className="text-primary font-mono font-bold">{count.toLocaleString()}</span> airdrops discovered
                </span>
              </div>
            </div>
          </div>

          {/* Floating token cards */}
          <div className="relative h-[400px] md:h-[300px]">
            {floatingTokens.map((token, index) => (
              <div
                key={token.name}
                className="absolute"
                style={{
                  left: `${(index % 3) * 33}%`,
                  top: `${Math.floor(index / 3) * 150}px`,
                  animationDelay: `${token.delay}s`,
                }}
              >
                <div
                  className={`
                  bg-card/80 backdrop-blur-sm border border-border rounded-xl p-6 
                  hover:scale-110 hover:shadow-2xl transition-all duration-300 float-animation
                  w-48 cursor-pointer
                `}
                >
                  <div
                    className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${token.color} text-white font-bold text-sm mb-2`}
                  >
                    {token.name}
                  </div>
                  <p className="text-foreground font-semibold">{token.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
