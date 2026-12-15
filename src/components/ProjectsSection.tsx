import { getPinnedProjects } from "@/lib/github";
import { type ProjectMediaConfig, portfolioData } from "@/lib/portfolio";
import { type ProjectIndexItem, ProjectsList } from "./ProjectsList";
import { RevealSection } from "./RevealSection";

const MAX_TECH_ICONS = 4;

export async function ProjectsSection() {
  const {
    projects: projectsConfig,
    githubUsername,
    projectLimit,
  } = portfolioData;
  const pinnedProjects = await getPinnedProjects(githubUsername, projectLimit);
  const overrides: Record<string, ProjectMediaConfig> = projectsConfig.details;

  const items: ProjectIndexItem[] = pinnedProjects.map((project) => {
    const detail = overrides[project.name.toLowerCase()];
    const title = detail?.title ?? project.name;
    const resolvedTech =
      project.tech.length > 1 || !detail?.tech ? project.tech : detail.tech;
    const tech = resolvedTech.slice(0, MAX_TECH_ICONS);

    const imageSrc = project.readmeImage ?? detail?.image?.src ?? null;
    const imageAlt = project.readmeImage
      ? (project.readmeImageAlt ?? `${title} preview`)
      : (detail?.image?.alt ?? `${title} preview`);
    const imageContain = Boolean(
      imageSrc?.toLowerCase().endsWith(".svg") ||
        (!project.readmeImage && detail?.image?.contain),
    );
    const imageUnoptimized = Boolean(
      imageSrc &&
        (/^https?:\/\//.test(imageSrc) ||
          imageSrc.toLowerCase().endsWith(".svg") ||
          imageSrc.toLowerCase().endsWith(".gif")),
    );

    return {
      name: project.name,
      repoSlug: `${project.owner}/${project.name}`,
      title,
      url: project.url,
      demo: project.demo ?? detail?.demo ?? null,
      description: project.description,
      language: project.language ?? detail?.tech?.[0] ?? null,
      tech,
      stars: project.stars,
      imageSrc,
      imageAlt,
      imageContain,
      imageUnoptimized,
    };
  });

  return (
    <RevealSection id="projects" className="projects-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{projectsConfig.label}</h2>
        </div>
        <div className="section-body">
          {items.length === 0 ? (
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
            <ProjectsList items={items} />
          )}
        </div>
      </div>
    </RevealSection>
  );
}
