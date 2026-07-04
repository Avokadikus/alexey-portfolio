import { SiteBackground } from "@/components/layout/site-background";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { ProjectsSection } from "@/components/sections/projects/projects-section";
import { SkillsSection } from "@/components/sections/skills/skills-section";
import { ProcessSection } from "@/components/sections/process/process-section";
import { ContactSection } from "@/components/sections/contact/contact-section";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030405] text-white">
      <SiteBackground />

      <div className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ProcessSection />
        <ContactSection />
      </div>
    </main>
  );
}