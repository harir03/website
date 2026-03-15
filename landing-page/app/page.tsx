
import { Navbar } from "@/components/responsiveness/navbar";
import { Hero } from "@/components/responsiveness/hero";
import { CodePreview } from "@/components/home/code-preview";
import { CoreCapabilities } from "@/components/home/core-capabilities";
import { Security } from "@/components/home/security";

import { FAQ } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import { Footer } from "@/components/responsiveness/footer";
import { Preloader } from "@/components/ui/effects/preloader";

import { auth0 } from "@/lib/auth0";

import ArchitectureSection from "@/components/landing/ArchitectureSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import TechStackSection from "@/components/landing/TechStackSection";
import MetricsSection from "@/components/landing/MetricsSection";
import ComplianceSection from "@/components/landing/ComplianceSection";
import RoadmapSection from "@/components/landing/RoadmapSection";

export default async function Home() {
  let session = null;
  try {
    session = await auth0.getSession();
  } catch (error) {
    console.error("Failed to retrieve Auth0 session:", error);
    // Proceed as logged out if session retrieval fails (e.g. missing env vars)
  }


  return (
    <main className="flex min-h-screen flex-col selection:bg-primary/20">
      <Preloader />
      <Navbar />
      <Hero />

      {/* INTELLI-CREDIT Project Sections */}
      <div className="relative z-10 bg-background">
        {/* --- Intelli-Credit Sections Start --- */}
        <ArchitectureSection />
        <FeaturesSection />
        <TechStackSection />
        <MetricsSection />
        <ComplianceSection />
        <RoadmapSection />
        {/* --- Intelli-Credit Sections End --- */}

        {/* Existing site content below (About, other projects, contact, etc.) */}
        <CodePreview />
        <CoreCapabilities />
        {/* <WhyMaf /> */}
        <Security />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
