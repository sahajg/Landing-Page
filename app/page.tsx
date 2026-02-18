import { NavBar } from "@/components/agency-ai/NavBar";
import { Hero } from "@/components/agency-ai/Hero";
import { ProblemSection } from "@/components/agency-ai/ProblemSection";
import { SolutionSection } from "@/components/agency-ai/SolutionSection";
import { HowItWorks } from "@/components/agency-ai/HowItWorks";
import { WhoItsFor } from "@/components/agency-ai/WhoItsFor";
import { Pricing } from "@/components/agency-ai/Pricing";
import { FinalCTA } from "@/components/agency-ai/FinalCTA";
import { Footer } from "@/components/agency-ai/Footer";
import { OurResults } from "@/components/agency-ai/OurResults";
import { CaseStudies } from "@/components/agency-ai/CaseStudies";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-bg-primary)]">
      <NavBar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <OurResults />
      <HowItWorks />
      <CaseStudies />
      <WhoItsFor />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
