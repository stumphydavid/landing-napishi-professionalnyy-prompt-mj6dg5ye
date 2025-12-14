import { Network, Bell, Compass, Link2 } from "lucide-react"

const networks = [
  "Ethereum",
  "Arbitrum",
  "Optimism",
  "Base",
  "zkSync",
  "Scroll",
  "Linea",
  "Polygon",
  "Avalanche",
  "BNB Chain",
  "Fantom",
  "Starknet",
  "Blast",
  "Manta",
  "Mode",
  "Zora",
  "Metis",
  "Mantle",
]

const features = [
  {
    icon: Network,
    title: "Multi-chain Scanner",
    description: "Scan 18+ networks instantly",
    content: (
      <div className="flex flex-wrap gap-2">
        {networks.map((network) => (
          <span
            key={network}
            className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-medium text-primary"
          >
            {network}
          </span>
        ))}
      </div>
    ),
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Bell,
    title: "Real-time Tracking",
    description: "Track upcoming drops before they launch",
    content: (
      <div className="space-y-3">
        {["LayerZero Airdrop", "EigenLayer Phase 2", "Base Ecosystem Rewards"].map((item, i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-accent/10 border border-accent/20 rounded-lg">
            <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-foreground">{item}</span>
          </div>
        ))}
      </div>
    ),
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Compass,
    title: "Tokenless Protocol Finder",
    description: "Discover promising protocols before token launch",
    content: (
      <div className="grid grid-cols-2 gap-3">
        {["Blast", "Scroll", "Linea", "Manta"].map((protocol) => (
          <div key={protocol} className="p-4 bg-card border border-border rounded-lg text-center">
            <p className="font-semibold text-foreground">{protocol}</p>
            <p className="text-xs text-green-400 mt-1">🔥 Active</p>
          </div>
        ))}
      </div>
    ),
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Link2,
    title: "One-click Claim",
    description: "Direct links to claim pages",
    content: (
      <div className="space-y-2">
        <div className="p-4 bg-card border border-border rounded-lg flex items-center justify-between group cursor-pointer hover:border-primary transition-colors">
          <span className="text-sm font-medium">Claim $EIGEN</span>
          <Link2 className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
        </div>
        <div className="p-4 bg-card border border-border rounded-lg flex items-center justify-between group cursor-pointer hover:border-primary transition-colors">
          <span className="text-sm font-medium">Claim $ARB</span>
          <Link2 className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    ),
    gradient: "from-green-500 to-emerald-500",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Powerful{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">Features</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="relative group bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6">{feature.description}</p>

                  <div className="mt-6">{feature.content}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
