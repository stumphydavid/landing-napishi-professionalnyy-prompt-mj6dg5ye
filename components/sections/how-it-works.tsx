import { Download, Wallet, Gift } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Download,
    title: "Install the extension",
    description: "Add Airdrop Radar to your Chrome browser in seconds. Free and secure.",
  },
  {
    number: "02",
    icon: Wallet,
    title: "Enter your wallet address",
    description: "Simply paste your wallet address. No connection required, completely safe.",
  },
  {
    number: "03",
    icon: Gift,
    title: "Claim your airdrops",
    description: "We scan 18+ networks and show you all unclaimed airdrops with direct claim links.",
  },
]

export function HowItWorks() {
  return (
    <section className="relative py-20 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            How It{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-16">Get started in three simple steps</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection lines */}
            <div className="hidden md:block absolute top-1/4 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#00d4ff] to-[#0066ff]" />

            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 text-center hover:scale-105 hover:shadow-2xl transition-all duration-300"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066ff] flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>

                  <Icon className="h-16 w-16 text-primary mx-auto mb-6 mt-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
