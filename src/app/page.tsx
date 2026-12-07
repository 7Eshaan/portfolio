import { AboutSection } from "@/components/AboutSection";
import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ToolsSection } from "@/components/ToolsSection";

export const revalidate = 3600;

export default function Home() {
  return (
    <div className="page-column" id="top">
      <Navbar />
      <Hero />
      <AboutSection />
      <ToolsSection />
      <ProjectsSection />
      <ResumeSection />
      <ContactSection />
      <BackToTop />
    </div>
  );
}
