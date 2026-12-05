import React from "react";
import { getPortfolioData } from "@/lib/storage";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, projects } = await getPortfolioData({
    includeUnpublished: false,
  });

  return (
    <div className="relative min-h-screen flex flex-col">
      <IntroLoader />
      <AmbientBackground />
      <Navbar />
      <main className="flex-1">
        <HeroSection settings={settings} />
        <AboutSection settings={settings} />
        <SkillsSection />
        <ProjectsSection projects={projects} />
        <WorkflowSection />
        <ServicesSection />
        <FaqSection />
        <ContactSection settings={settings} />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
