import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Hero } from "@/components/sections/Hero";
import { PlatformOverview } from "@/components/sections/PlatformOverview";
import { ThesisHorizontalScroll } from "@/components/sections/ThesisHorizontalScroll";
import { MarketOpportunity } from "@/components/sections/MarketOpportunity";
import { Portfolio } from "@/components/sections/Portfolio";
import { CMOShowcase } from "@/components/sections/CMOShowcase";
import { ReturnModel } from "@/components/sections/ReturnModel";
import { LeadershipTeam } from "@/components/sections/LeadershipTeam";
import { ROVAFramework } from "@/components/sections/ROVAFramework";
import { MissionVision } from "@/components/sections/MissionVision";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      
      {/* Section 1: Hero */}
      <Hero />
      
      {/* Section 2: Platform Overview */}
      <PlatformOverview />
      
      {/* Section 3: The Thesis - Horizontal Scroll */}
      <ThesisHorizontalScroll />
      
      {/* Section 4: Market Opportunity */}
      <MarketOpportunity />
      
      {/* Section 5: Portfolio Companies */}
      <Portfolio />
      
      {/* Section 6: CMO Manufacturing Showcase */}
      <CMOShowcase />
      
      {/* Section 7: Return Model */}
      <ReturnModel />
      
      {/* Section 8: Leadership Team */}
      <LeadershipTeam />
      
      {/* Section 9: ROVA Framework */}
      <ROVAFramework />
      
      {/* Section 10: Mission & Vision */}
      <MissionVision />
      
      {/* Section 11: Contact */}
      <ContactSection />
      
      <Footer />
    </main>
  );
}
