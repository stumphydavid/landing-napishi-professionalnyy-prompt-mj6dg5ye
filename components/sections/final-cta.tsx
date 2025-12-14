import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="relative py-32 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-8">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">Free Chrome Extension</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-balance mb-6">
            Start Finding Hidden{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
              Airdrops Today
            </span>
          </h2>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join 50,000+ crypto hunters who never miss an airdrop. Scan across 18+ networks in seconds.
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:scale-105 hover:shadow-[0_0_50px_rgba(0,212,255,0.7)] transition-all duration-300 text-white font-bold px-12 py-8 text-xl group"
          >
            Get Airdrop Radar Cloud
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
          </Button>

          <p className="text-sm text-muted-foreground mt-6">Free to install • No wallet connection required</p>
        </div>
      </div>
    </section>
  )
}
