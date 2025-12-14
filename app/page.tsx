import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CryptoBackground } from "@/components/crypto-background"
import { HeroSection } from "@/components/sections/hero-section"
import { TrendingDrops } from "@/components/sections/trending-drops"
import { FeaturesSection } from "@/components/sections/features-section"
import { SocialProof } from "@/components/sections/social-proof"
import { HowItWorks } from "@/components/sections/how-it-works"
import { FinalCTA } from "@/components/sections/final-cta"

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <CryptoBackground />
      <Header />

      <main className="relative z-10 pt-20">
        <HeroSection />
        <TrendingDrops />
        <FeaturesSection />
        <SocialProof />
        <HowItWorks />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}
