import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PricingPreview } from "@/components/home/PricingPreview";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { FinalCTA } from "@/components/home/FinalCTA";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WhyChooseUs />
      <ServicesSection />
      <PricingPreview />
      <PortfolioPreview />
      <FinalCTA />
      <LeadCapturePopup />
    </main>
  );
}
