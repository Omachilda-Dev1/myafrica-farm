import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturedFarms } from "@/components/landing/featured-farms";
import { Testimonials } from "@/components/landing/testimonials";
import { ImpactSection } from "@/components/landing/impact-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturedFarms />
      <ImpactSection />
      <Testimonials />
      <Footer />
    </main>
  );
}
