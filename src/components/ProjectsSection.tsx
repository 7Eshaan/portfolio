import Image from "next/image";
import { type GitHubProject, getPinnedProjects } from "@/lib/github";
import { type ProjectMediaConfig, portfolioData } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";
import { TechBrandIcon } from "./TechBrandIcon";

const MAX_TECH_ICONS = 5;

function getProjectStatus(
  project: GitHubProject,
  fallbackDemo?: string,
): {
  label: string;
  color: string;
} {
  if (project.archived) {
    return { label: "Archived", color: "#888888" };
  }
  if (project.demo ?? fallbackDemo) {
    return { label: "Live", color: "#7cb87c" };
  }
  return { label: "Building", color: "#e85d20" };
}

function GitHubOctocatIcon() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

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
          <h3 className="section-heading">{projectsConfig.heading}</h3>

          {pinnedProjects.length === 0 ? (
            <p className="mt-8 text-[15px] text-muted-light">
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
            <div className="projects-grid">
              {pinnedProjects.map((project) => {
                const detail = overrides[project.name.toLowerCase()];
                const title = detail?.title ?? project.name;
                const status =
                  detail?.status ?? getProjectStatus(project, detail?.demo);
                const resolvedTech =
                  project.tech.length > 1 || !detail?.tech
                    ? project.tech
                    : detail.tech;
                const tech = resolvedTech.slice(0, MAX_TECH_ICONS);

                return (
                  <a
                    key={project.url}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="lorex-card"
                  >
                    <span
                      className="corner-tick corner-tick--tl"
                      aria-hidden="true"
                    />
                    <span
                      className="corner-tick corner-tick--tr"
                      aria-hidden="true"
                    />
                    <span
                      className="corner-tick corner-tick--bl"
                      aria-hidden="true"
                    />
                    <span
                      className="corner-tick corner-tick--br"
                      aria-hidden="true"
                    />

                    <div className="lorex-preview">
                      {detail?.image ? (
                        <div className="lorex-shot">
                          <Image
                            src={detail.image.src}
                            alt={detail.image.alt}
                            width={detail.image.width}
                            height={detail.image.height}
                            sizes="(max-width: 600px) 86vw, 240px"
                            className={
                              detail.image.contain
                                ? "lorex-shot-img lorex-shot-img--contain"
                                : "lorex-shot-img"
                            }
                          />
                        </div>
                      ) : (
                        <div className="lorex-shot lorex-shot--empty">
                          <span>{title}</span>
                        </div>
                      )}
                    </div>

                    <div className="lorex-header">
                      <h4 className="lorex-title">{title}</h4>
                      <div className="lorex-stats">
                        <span className="lorex-status">
                          <span
                            className="lorex-status-dot"
                            style={{ backgroundColor: status.color }}
                            aria-hidden="true"
                          />
                          <span>{status.label}</span>
                        </span>
                        <span className="lorex-stars" title="GitHub stars">
                          <GitHubOctocatIcon />
                          <span className="sr-only">GitHub stars: </span>
                          <span>{project.stars}</span>
                        </span>
                      </div>
                    </div>

                    <p className="lorex-desc">
                      {project.description || "No description provided."}
                    </p>

                    {tech.length > 0 && (
                      <ul
                        className="lorex-tech list-none"
                        aria-label="Technologies"
                      >
                        {tech.map((lang) => (
                          <li
                            key={lang}
                            title={lang}
                            className="lorex-tech-item"
                          >
                            <TechBrandIcon name={lang} />
                            <span className="sr-only">{lang}</span>
                          </li>
                        ))}
                      </ul>
                    )}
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
