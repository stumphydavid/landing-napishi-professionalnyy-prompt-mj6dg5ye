import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CryptoBackground } from "@/components/crypto-background"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, Lock, ArrowRight } from "lucide-react"
import Link from "next/link"

const updates = [
  {
    version: "v2.5",
    date: "December 2024",
    title: "Scroll ($SCR) Airdrop Tracking",
    description: "Added comprehensive support for Scroll network airdrop detection and claims.",
    badge: "New",
    features: [
      "Real-time $SCR airdrop scanning",
      "Direct claim links for eligible wallets",
      "Historical Scroll activity tracking",
    ],
  },
  {
    version: "v2.4",
    date: "November 2024",
    title: "Tokenless Protocol Radar",
    description: "Discover promising protocols before they launch tokens and maximize your airdrop potential.",
    badge: "Feature",
    features: ["Automatic protocol discovery", "Activity tracking and scores", "Early notification system"],
  },
  {
    version: "v2.3",
    date: "October 2024",
    title: "Support for 5 New Networks",
    description: "Expanded coverage to Blast, Manta, Mode, Zora, and Metis networks.",
    badge: "Update",
    features: ["Blast ecosystem airdrops", "Manta Pacific tracking", "Mode network integration"],
  },
  {
    version: "v2.2",
    date: "September 2024",
    title: "Real-time Notification System",
    description: "Never miss a claim deadline with instant browser notifications for new airdrops.",
    badge: "Feature",
    features: ["Instant push notifications", "Customizable alerts", "Deadline reminders"],
  },
]

const comingSoon = [
  {
    title: "Mobile App",
    description: "Track airdrops on the go with our iOS and Android apps",
    locked: true,
  },
  {
    title: "Portfolio Integration",
    description: "Sync with your DeFi portfolio for personalized airdrop suggestions",
    locked: true,
  },
  {
    title: "AI-Powered Predictions",
    description: "Machine learning to predict which protocols might airdrop next",
    locked: true,
  },
]

export default function WhatsNewPage() {
  return (
    <div className="relative min-h-screen">
      <CryptoBackground />
      <Header />

      <main className="relative z-10 pt-20">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-5xl mx-auto">
            {/* Page header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2 mb-8">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-accent">Release Notes</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                What's{" "}
                <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">New</span>{" "}
                in Airdrop Radar
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We're constantly improving to help you find more airdrops across more networks
              </p>
            </div>

            {/* Updates timeline */}
            <div className="space-y-8 mb-20">
              {updates.map((update, index) => (
                <div
                  key={update.version}
                  className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-bold text-foreground">{update.version}</h3>
                          <Badge className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-white border-0">
                            {update.badge}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{update.date}</p>
                      </div>
                    </div>
                  </div>

                  <h4 className="text-xl font-semibold text-foreground mb-2">{update.title}</h4>
                  <p className="text-muted-foreground mb-4">{update.description}</p>

                  <ul className="space-y-2">
                    {update.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Coming soon section */}
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-center mb-12">
                Coming{" "}
                <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">Soon</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {comingSoon.map((item, index) => (
                  <div
                    key={item.title}
                    className="relative bg-card/30 backdrop-blur-sm border border-border rounded-xl p-6 overflow-hidden"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="absolute top-4 right-4">
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-2 opacity-70">{item.title}</h3>
                    <p className="text-muted-foreground text-sm opacity-60">{item.description}</p>

                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent backdrop-blur-[2px] flex items-center justify-center">
                      <Badge className="bg-accent/20 text-accent border-accent/30">In Development</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email signup */}
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">Stay Updated</h3>
              <p className="text-muted-foreground mb-6">Subscribe to get notified about new features and updates</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                />
                <Button className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:opacity-90 text-white font-semibold whitespace-nowrap">
                  Subscribe
                </Button>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <Link href="/">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] hover:scale-105 hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all duration-300 text-white font-semibold px-8 group"
                >
                  Get Airdrop Radar Cloud
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
