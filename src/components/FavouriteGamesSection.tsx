import { portfolioData } from "@/lib/portfolio";
import { FavouriteGamesAccordion } from "./FavouriteGamesAccordion";
import { RevealSection } from "./RevealSection";

export function FavouriteGamesSection() {
  const { games } = portfolioData;

  return (
    <RevealSection id="games" className="games-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{games.label}</h2>
        </div>
        <div className="section-body">
          <FavouriteGamesAccordion games={games.items} />
        </div>
      </div>
    </RevealSection>
  );
}
