import {
  getContributionCalendar,
  getMergedPullRequests,
  getPinnedProjects,
} from "@/lib/github";
import { type ProjectMediaConfig, portfolioData } from "@/lib/portfolio";
import {
  BottomDock,
  type DockActivityData,
  type DockPrItem,
  type DockProjectItem,
} from "./BottomDock";

const ACTIVITY_BAR_COUNT = 28;

export async function BottomDockSection() {
  const {
    githubUsername,
    projectLimit,
    projects: projectsConfig,
  } = portfolioData;

  const [pinnedProjects, calendar, mergedPrs] = await Promise.all([
    getPinnedProjects(githubUsername, projectLimit),
    getContributionCalendar(githubUsername),
    getMergedPullRequests(githubUsername),
  ]);

  const overrides: Record<string, ProjectMediaConfig> = projectsConfig.details;

  const projects: DockProjectItem[] = pinnedProjects.map((project) => {
    const detail = overrides[project.name.toLowerCase()];
    return {
      title: detail?.title ?? project.name,
      url: project.url,
      language: project.language ?? detail?.tech?.[0] ?? null,
      stars: project.stars,
    };
  });

  const prs: DockPrItem[] = mergedPrs.slice(0, 10).map((pr) => ({
    title: pr.title,
    url: pr.url,
    repo: pr.repo,
    mergedAt: pr.mergedAt,
    additions: pr.additions,
    deletions: pr.deletions,
  }));

  const rawWeeks = calendar?.weeks ?? [];
  const trailingWeeks = rawWeeks.slice(-ACTIVITY_BAR_COUNT);
  const weekTotals = trailingWeeks.map((week) =>
    week.reduce((sum, day) => sum + (day?.count ?? 0), 0),
  );
  const paddedTotals =
    weekTotals.length < ACTIVITY_BAR_COUNT
      ? [
          ...Array.from(
            { length: ACTIVITY_BAR_COUNT - weekTotals.length },
            () => 0,
          ),
          ...weekTotals,
        ]
      : weekTotals;
  const maxWeekTotal = Math.max(1, ...paddedTotals);
  const weeklyBars = paddedTotals.map((total) => ({
    count: total,
    intensity: total / maxWeekTotal,
  }));

  const totalAdditions = mergedPrs.reduce((sum, pr) => sum + pr.additions, 0);
  const totalDeletions = mergedPrs.reduce((sum, pr) => sum + pr.deletions, 0);

  const activity: DockActivityData = {
    totalContributions: calendar?.total ?? 0,
    weeklyBars,
    prCount: mergedPrs.length,
    totalAdditions,
    totalDeletions,
  };

  return (
    <BottomDock
      username={githubUsername}
      email={portfolioData.contact.email}
      resumeHref={portfolioData.resume.href}
      socialLinks={portfolioData.socialLinks}
      projects={projects}
      prs={prs}
      activity={activity}
    />
  );
}
