import { BottomDockSection } from "@/components/BottomDockSection";
import { ContactSection } from "@/components/ContactSection";
import { ContributionsSection } from "@/components/ContributionsSection";
import { FavouriteGamesSection } from "@/components/FavouriteGamesSection";
import { FooterIllustration } from "@/components/FooterIllustration";
import { Hero } from "@/components/Hero";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ThemeToggle } from "@/components/ThemeToggle";

export const revalidate = 3600;

export default function Home() {
  return (
    <div id="top">
      <div className="page-column">
        <div className="top-utility-bar">
          <ThemeToggle />
        </div>
        <Hero />
        <ProjectsSection />
        <TechStackSection />
        <ContributionsSection />
        <OpenSourceSection />
        <FavouriteGamesSection />
        <ContactSection />
      </div>
      <FooterIllustration />
      <BottomDockSection />
    </div>
  );
}
