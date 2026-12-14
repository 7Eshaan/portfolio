import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import { getPinnedProjects } from "@/lib/github";
import { type ProjectMediaConfig, portfolioData } from "@/lib/portfolio";
import { ProjectMarkIcon } from "./ProjectMarkIcon";
import { RevealSection } from "./RevealSection";

export async function ProjectsSection() {
  const {
    projects: projectsConfig,
    githubUsername,
    projectLimit,
  } = portfolioData;
  const pinnedProjects = await getPinnedProjects(githubUsername, projectLimit);
  const overrides: Record<string, ProjectMediaConfig> = projectsConfig.details;

  return (
    <RevealSection id="projects" className="projects-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{projectsConfig.label}</h2>
        </div>
        <div className="section-body">
          {pinnedProjects.length === 0 ? (
            <p className="pt-1 text-[14px] text-muted-light">
              Unable to load pinned repositories right now —{" "}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-4"
              >
                view them on GitHub
              </a>
              .
            </p>
          ) : (
            <div className="projects-bento-grid">
              {pinnedProjects.map((project) => {
                const detail = overrides[project.name.toLowerCase()];
                const title = detail?.title ?? project.name;
                const primaryLang =
                  project.language ?? detail?.tech?.[0] ?? null;

                return (
                  <a
                    key={project.url}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-bento-card"
                  >
                    <svg className="project-bento-border" aria-hidden="true">
                      <rect
                        className="project-bento-dash"
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                        rx="14"
                        ry="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="18 11"
                      />
                      <rect
                        className="project-bento-loop"
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                        rx="14"
                        ry="14"
                        fill="none"
                        pathLength={100}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="101"
                      />
                    </svg>
                    <div className="project-bento-top">
                      <ProjectMarkIcon
                        name={project.name}
                        title={title}
                        language={primaryLang}
                      />
                      <div className="project-bento-meta">
                        {project.stars > 0 && (
                          <span className="project-bento-stars">
                            <StarIcon
                              className="project-bento-star-icon"
                              aria-hidden="true"
                            />
                            <span>{project.stars.toLocaleString("en-US")}</span>
                            <span className="sr-only">stars</span>
                          </span>
                        )}
                        <ArrowUpRightIcon
                          className="project-bento-arrow"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <h3 className="project-bento-title">{title}</h3>
                    <p className="project-bento-desc">
                      {project.description || "No description provided."}
                    </p>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </RevealSection>
  );
}
