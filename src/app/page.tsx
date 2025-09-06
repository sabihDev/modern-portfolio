"use client";

import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import SkillsSection from "@/components/skills-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-theme-muted/60 dark:bg-theme-muted/80 transition-colors">
      <Navigation />
      <main>
        <HeroSection />

        {/* About Section */}
        <div className="relative z-10">
          <AboutSection />
        </div>

        {/* Projects Section */}
        <div className="relative z-10">
          <ProjectsSection />
        </div>

        {/* Skills Section */}
        <div className="relative z-10">
          <SkillsSection />
        </div>

        {/* Contact Section */}
        <div className="relative z-10">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
