import { portfolioData } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";
import { TechStackBoard } from "./TechStackBoard";

export function TechStackSection() {
  const { techStack } = portfolioData;

  return (
    <RevealSection id="tech-stack" className="stack-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{techStack.label}</h2>
        </div>
        <div className="section-body">
          <TechStackBoard layers={techStack.layers} items={techStack.items} />
        </div>
      </div>
    </RevealSection>
  );
}
