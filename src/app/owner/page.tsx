import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WhySection } from "@/components/sections/WhySection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { RulesSection } from "@/components/sections/RulesSection";
import { WarrantySection } from "@/components/sections/WarrantySection";
import { InviteSection } from "@/components/sections/InviteSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar variant="owner" />
      <Hero variant="owner" />
      <WhySection />
      <HowItWorks />
      <RulesSection />
      <WarrantySection />
      <InviteSection />
      <Footer />
    </main>
  );
}
