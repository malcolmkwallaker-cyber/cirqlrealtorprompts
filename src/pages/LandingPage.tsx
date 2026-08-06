import { Hero } from "../components/marketing/Hero";
import { Testimonials } from "../components/marketing/Testimonials";
import { Benefits } from "../components/marketing/Benefits";
import { FeaturedSkills } from "../components/marketing/FeaturedSkills";
import { HowItWorks } from "../components/marketing/HowItWorks";
import { PlaybooksSection } from "../components/marketing/PlaybooksSection";
import { PricingSection } from "../components/marketing/PricingSection";
import { FAQSection } from "../components/marketing/FAQSection";

export default function LandingPage() {
  return (
    <div>
      <Hero />
      <Testimonials />
      <Benefits />
      <FeaturedSkills />
      <HowItWorks />
      <PlaybooksSection />
      <PricingSection />
      <FAQSection />
    </div>
  );
}
