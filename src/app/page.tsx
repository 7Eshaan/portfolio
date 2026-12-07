import { AboutSection } from "@/components/AboutSection";
import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { ContributionsSection } from "@/components/ContributionsSection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ProjectsSection } from "@/components/ProjectsSection";

export const revalidate = 3600;

export default function Home() {
  return (
    <div className="page-column" id="top">
      <Navbar />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ContributionsSection />
      <OpenSourceSection />
      <ContactSection />
      <BackToTop />
    </div>
  );
}
