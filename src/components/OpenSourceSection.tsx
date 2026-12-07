import { getMergedPullRequests } from "@/lib/github";
import { portfolioData } from "@/lib/portfolio";
import { OpenSourceList } from "./OpenSourceList";
import { RevealSection } from "./RevealSection";

export async function OpenSourceSection() {
  const { githubUsername } = portfolioData;
  const prs = await getMergedPullRequests(githubUsername);

  return (
    <RevealSection id="open-source" className="open-source-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">OPEN SOURCE</h2>
        </div>
        <div className="section-body">
          {prs.length > 0 ? (
            <OpenSourceList prs={prs} username={githubUsername} />
          ) : (
            <p className="text-[14px] text-muted-light">
              Unable to load merged pull requests right now —{" "}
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
