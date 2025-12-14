import { Users, Shield, Globe } from "lucide-react"

const testimonials = [
  {
    name: "Alex Chen",
    role: "DeFi Trader",
    avatar: "👤",
    content: "Found over $3,000 in unclaimed airdrops I didn't even know about. This tool is a game-changer!",
  },
  {
    name: "Sarah Johnson",
    role: "Crypto Investor",
    avatar: "👩",
    content: "The multi-chain support is incredible. Saved me hours of manual checking across different networks.",
  },
  {
    name: "Mike Rodriguez",
    role: "NFT Collector",
    avatar: "🧑",
    content: "Real-time notifications helped me claim the Arbitrum airdrop immediately. Never missing a drop again!",
  },
]

const stats = [
  { icon: Users, label: "Active Users", value: "50,000+" },
  { icon: Shield, label: "Networks Supported", value: "18+" },
  { icon: Globe, label: "Airdrops Tracked", value: "127K+" },
]

export function SocialProof() {
  return (
    <section className="relative py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Trusted by{" "}
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
                50,000+ Crypto Hunters
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">Join thousands finding hidden airdrops every day</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8 text-center"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <p className="text-4xl font-bold text-foreground mb-2">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              )
            })}
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-foreground leading-relaxed">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
