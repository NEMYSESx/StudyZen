import { HeroSection } from "@/components/sections/hero-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CTASection } from "@/components/sections/cta-section"
import { Footer } from "@/components/layout/footer"
import { Navigation } from "@/components/layout/navigation"
import { FloatingParticles } from "@/components/common/floating-particles"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-dotted relative">
      <FloatingParticles />
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
