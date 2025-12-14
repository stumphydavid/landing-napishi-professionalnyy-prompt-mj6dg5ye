import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CryptoBackground } from "@/components/crypto-background"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Pin, Wallet, Scan, ArrowRight } from "lucide-react"
import Link from "next/link"

const nextSteps = [
  {
    icon: Pin,
    title: "Pin the extension to your toolbar",
    description: "Click the puzzle icon in Chrome and pin Airdrop Radar for easy access",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Wallet,
    title: "Enter your first wallet address",
    description: "Paste any Ethereum-compatible address to start scanning",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Scan,
    title: "Check for unclaimed tokens",
    description: "We'll scan 18+ networks and show you all available airdrops",
    color: "from-orange-500 to-red-500",
  },
]

export default function ThanksPage() {
  return (
    <div className="relative min-h-screen">
      <CryptoBackground />
      <Header />

      <main className="relative z-10 pt-20">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            {/* Success animation */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066ff] mb-8 animate-in zoom-in duration-500">
                <CheckCircle2 className="h-12 w-12 text-white" />
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                You're All Set! 🎯
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                Thanks for installing Airdrop Radar. Start scanning for unclaimed airdrops now.
              </p>
            </div>

            {/* Next steps cards */}
            <div className="space-y-6 mb-16">
              {nextSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div
                    key={step.title}
                    className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom-10 duration-700"
                    style={{ animationDelay: `${(index + 3) * 100}ms` }}
                  >
                    <div className="flex items-start gap-6">
                      <div
                        className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                      </div>
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
                        {index + 1}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Quick links */}
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 mb-12 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-600">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Quick Links</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/what-is-new">
                  <div className="p-4 bg-background border border-border rounded-lg hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">See what's new</span>
                      <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">Check out the latest features</p>
                  </div>
                </Link>

                <div className="p-4 bg-background border border-border rounded-lg hover:border-primary transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">Join the community</span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Connect with other airdrop hunters</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center animate-in fade-in slide-in-from-bottom-14 duration-700 delay-700">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:scale-105 hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all duration-300 text-white font-semibold px-8 group"
              >
                Open Airdrop Radar
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
