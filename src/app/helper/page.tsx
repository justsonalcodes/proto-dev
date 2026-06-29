import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { HelperWhySection } from "@/components/sections/HelperWhySection";
import { HelperHowItWorks } from "@/components/sections/HelperHowItWorks";
import { HelperGetJobs } from "@/components/sections/HelperGetJobs";
import { HelperWorkRules } from "@/components/sections/HelperWorkRules";
import { HelperGetPaid } from "@/components/sections/HelperGetPaid";
import { InviteSection } from "@/components/sections/InviteSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar variant="helper" />
      <Hero variant="helper" />
      <HelperWhySection />
      <HelperHowItWorks />
      <HelperGetJobs />
      <HelperGetPaid />
      <HelperWorkRules />
      <InviteSection className="bg-white py-10 sm:py-16" />
      <Footer />
    </main>
  );
}
