import { portfolioData } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <RevealSection id="about" className="about-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{about.label}</h2>
        </div>
        <div className="section-body">
          <div className="about-copy">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-meta">
            {about.meta.map((item) => (
              <div key={item.label} className="about-meta-row">
                <span className="about-meta-label">{item.label}</span>
                <span className="about-meta-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
