import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { HelperWhySection } from "@/components/sections/HelperWhySection";
import { HelperHowItWorks } from "@/components/sections/HelperHowItWorks";
import { HelperWorkRules } from "@/components/sections/HelperWorkRules";
import { WarrantySection } from "@/components/sections/WarrantySection";
import { HelperGetPaid } from "@/components/sections/HelperGetPaid";
import { InviteSection } from "@/components/sections/InviteSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HelperWhySection />
      <HelperHowItWorks />
      <HelperWorkRules />
      <WarrantySection />
      <HelperGetPaid />
      <InviteSection />
      <Footer />
    </main>
  );
}
