import { getContributionCalendar } from "@/lib/github";
import { portfolioData } from "@/lib/portfolio";
import { ContributionGraph } from "./ContributionGraph";
import { RevealSection } from "./RevealSection";

export async function ContributionsSection() {
  const { githubUsername } = portfolioData;
  const calendar = await getContributionCalendar(githubUsername);

  return (
    <RevealSection id="contributions" className="contributions-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">CONTRIBUTIONS</h2>
        </div>
        <div className="section-body">
          {calendar ? (
            <ContributionGraph calendar={calendar} username={githubUsername} />
          ) : (
            <p className="text-[14px] text-muted-light">
              Unable to load GitHub contributions right now —{" "}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-4"
              >
                view on GitHub
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </RevealSection>
  );
}
