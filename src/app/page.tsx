import { ContactSection } from "@/components/ContactSection";
import { ContributionsSection } from "@/components/ContributionsSection";
import { DockNavbar } from "@/components/DockNavbar";
import { FavouriteGamesSection } from "@/components/FavouriteGamesSection";
import { FooterIllustration } from "@/components/FooterIllustration";
import { Hero } from "@/components/Hero";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";

export const revalidate = 3600;

export default function Home() {
  return (
    <div id="top">
      <div className="page-column">
        <DockNavbar />
        <Hero />
        <ProjectsSection />
        <TechStackSection />
        <ContributionsSection />
        <OpenSourceSection />
        <FavouriteGamesSection />
        <ContactSection />
      </div>
      <FooterIllustration />
    </div>
  );
}
