import { Badge } from "@/components/ui/badge"
import { TrendingUp, CheckCircle2, Clock } from "lucide-react"

const trendingAirdrops = [
  {
    name: "EigenLayer",
    token: "$EIGEN",
    network: "Ethereum",
    value: "Average claim: $2,400+",
    status: "claimable",
    icon: "⚡",
    color: "border-blue-500/20 bg-blue-500/5",
  },
  {
    name: "Arbitrum",
    token: "$ARB",
    network: "Arbitrum",
    value: "1.1B tokens distributed",
    status: "claimable",
    icon: "🔷",
    color: "border-blue-400/20 bg-blue-400/5",
  },
  {
    name: "zkSync",
    token: "$ZK",
    network: "zkSync Era",
    value: "3.6B $ZK airdrop",
    status: "claimable",
    icon: "⚪",
    color: "border-purple-500/20 bg-purple-500/5",
  },
  {
    name: "Scroll",
    token: "$SCR",
    network: "Scroll",
    value: "$SCR available to claim",
    status: "active",
    icon: "📜",
    color: "border-orange-500/20 bg-orange-500/5",
  },
  {
    name: "Starknet",
    token: "$STRK",
    network: "Starknet",
    value: "Massive distribution",
    status: "upcoming",
    icon: "⭐",
    color: "border-pink-500/20 bg-pink-500/5",
  },
]

export function TrendingDrops() {
  return (
    <section className="relative py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-center">
              Trending{" "}
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
                Airdrops
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingAirdrops.map((airdrop, index) => (
              <div
                key={airdrop.name}
                className={`
                  relative group bg-card/50 backdrop-blur-sm border rounded-xl p-6 
                  hover:scale-105 hover:shadow-2xl transition-all duration-300
                  ${airdrop.color}
                `}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{airdrop.icon}</div>
                  {airdrop.status === "claimable" && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Claimable
                    </Badge>
                  )}
                  {airdrop.status === "active" && (
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                      <Clock className="h-3 w-3 mr-1" />
                      Active
                    </Badge>
                  )}
                  {airdrop.status === "upcoming" && (
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Upcoming</Badge>
                  )}
                </div>

                <h3 className="text-xl font-bold text-foreground mb-1">{airdrop.name}</h3>
                <p className="text-primary font-mono font-semibold mb-2">{airdrop.token}</p>
                <p className="text-sm text-muted-foreground mb-3">{airdrop.network}</p>
                <p className="text-foreground font-medium">{airdrop.value}</p>

                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
