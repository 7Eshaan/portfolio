import Image from "next/image";
import { getPinnedProjects } from "@/lib/github";
import { type ProjectMediaConfig, portfolioData } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";
import { TechBrandIcon } from "./TechBrandIcon";

const MAX_TECH_ICONS = 5;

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
                      <Image
                        src="/projects/macos-wallpaper.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 600px) 90vw, 270px"
                        className="lorex-preview-wallpaper"
                        aria-hidden="true"
                      />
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
