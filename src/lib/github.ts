import { unstable_cache } from "next/cache";

export interface GitHubProject {
  name: string;
  owner: string;
  url: string;
  description: string;
  stars: number;
  forks: number;
  language: string | null;
  demo: string | null;
  tech: string[];
  archived: boolean;
  pushedAt: string | null;
  readmeImage: string | null;
  readmeImageAlt: string | null;
}

interface BaseProject {
  name: string;
  owner: string;
  url: string;
  description: string;
  stars: number;
  forks: number;
  language: string | null;
  demo?: string | null;
  tech?: string[];
  archived?: boolean;
  pushedAt?: string | null;
}

const HEADERS = { "User-Agent": "portfolio-site" };
const REVALIDATE_SECONDS = 3600;
const MIN_LANGUAGE_SHARE = 0.002;
const LANGUAGE_NAMES: Record<string, string> = { Dockerfile: "Docker" };

function apiHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  return token ? { ...HEADERS, Authorization: `Bearer ${token}` } : HEADERS;
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: apiHeaders(),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

async function fromGraphQL(username: string): Promise<BaseProject[]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return [];

  const query = `
    query ($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              url
              description
              stargazerCount
              forkCount
              homepageUrl
              isArchived
              pushedAt
              owner { login }
              primaryLanguage { name }
              languages(first: 8, orderBy: { field: SIZE, direction: DESC }) {
                edges {
                  size
                  node { name }
                }
              }
            }
          }
        }
      }
    }`;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      ...HEADERS,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return [];

  interface GraphQLNode {
    name: string;
    url: string;
    description: string | null;
    stargazerCount: number;
    forkCount: number;
    homepageUrl: string | null;
    isArchived: boolean;
    pushedAt: string | null;
    owner: { login: string };
    primaryLanguage: { name: string } | null;
    languages?: {
      edges?: Array<{ size: number; node: { name: string } }>;
    };
  }

  const json = (await res.json()) as {
    data?: { user?: { pinnedItems?: { nodes?: GraphQLNode[] } } };
  };

  return (json.data?.user?.pinnedItems?.nodes ?? []).map((node) => {
    const edges = node.languages?.edges ?? [];
    const total = edges.reduce((sum, edge) => sum + edge.size, 0);
    const tech =
      total > 0
        ? edges
            .filter((edge) => edge.size / total >= MIN_LANGUAGE_SHARE)
            .map((edge) => LANGUAGE_NAMES[edge.node.name] ?? edge.node.name)
        : [];
    const demoUrl = node.homepageUrl?.trim();

    return {
      name: node.name,
      owner: node.owner.login,
      url: node.url,
      description: node.description ?? "",
      stars: node.stargazerCount,
      forks: node.forkCount,
      language: node.primaryLanguage?.name ?? null,
      demo: demoUrl && /^https?:\/\//.test(demoUrl) ? demoUrl : null,
      tech,
      archived: node.isArchived,
      pushedAt: node.pushedAt,
    };
  });
}

async function fromProfilePage(username: string): Promise<BaseProject[]> {
  const res = await fetch(`https://github.com/${username}`, {
    headers: HEADERS,
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return [];
  const html = await res.text();

  const projects: BaseProject[] = [];
  const blocks = html.split("pinned-item-list-item-content").slice(1);

  for (const raw of blocks) {
    const block = raw.split("</li>")[0];
    const link = block.match(/href="\/([^"/]+)\/([^"/]+)"/);
    if (!link) continue;

    const desc = block.match(/pinned-item-desc[^>]*>([\s\S]*?)<\/p>/);
    const lang = block.match(/itemprop="programmingLanguage">([^<]+)</);
    const starMatch = block.match(
      /href="\/[^"/]+\/[^"/]+\/stargazers"[^>]*>[\s\S]*?<\/svg>\s*([\d,]+)/,
    );
    const forkMatch = block.match(
      /href="\/[^"/]+\/[^"/]+\/forks"[^>]*>[\s\S]*?<\/svg>\s*([\d,]+)/,
    );

    projects.push({
      owner: link[1],
      name: link[2],
      url: `https://github.com/${link[1]}/${link[2]}`,
      description: desc ? cleanText(desc[1]) : "",
      stars: starMatch ? Number(starMatch[1].replaceAll(",", "")) : 0,
      forks: forkMatch ? Number(forkMatch[1].replaceAll(",", "")) : 0,
      language: lang ? cleanText(lang[1]) : null,
    });
  }
  return projects;
}

async function fromRestApi(username: string): Promise<BaseProject[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`,
    {
      headers: apiHeaders(),
      next: { revalidate: REVALIDATE_SECONDS },
    },
  );
  if (!res.ok) return [];

  interface RestRepo {
    name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    homepage: string | null;
    archived: boolean;
    pushed_at: string | null;
    fork: boolean;
    owner: { login: string };
  }

  const repos = (await res.json()) as RestRepo[];
  return repos
    .filter((repo) => !repo.fork)
    .map((repo) => {
      const demoUrl = repo.homepage?.trim();
      return {
        name: repo.name,
        owner: repo.owner.login,
        url: repo.html_url,
        description: repo.description ?? "",
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        demo: demoUrl && /^https?:\/\//.test(demoUrl) ? demoUrl : null,
        archived: repo.archived,
        pushedAt: repo.pushed_at,
      };
    });
}

const BADGE_URL_PATTERNS = [
  "img.shields.io",
  "shields.io",
  "badgen.net",
  "codecov.io",
  "coveralls.io",
  "travis-ci.",
  "circleci.com",
  "david-dm.org",
  "snyk.io",
  "sonarcloud.io",
  "komarev.com",
  "star-history.com",
  "contrib.rocks",
  "vercel.com/button",
  "/actions/workflows/",
  "badge.svg",
] as const;

async function fetchReadmeMarkdown(
  owner: string,
  repo: string,
): Promise<string | null> {
  for (const filename of ["README.md", "readme.md"]) {
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${filename}`,
        {
          headers: HEADERS,
          next: { revalidate: REVALIDATE_SECONDS },
        },
      );
      if (res.ok) return await res.text();
    } catch {
      // try next filename casing
    }
  }
  return null;
}

function normalizeReadmeImageUrl(
  rawUrl: string,
  owner: string,
  repo: string,
): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed || /^data:/i.test(trimmed)) return null;

  const blobMatch = trimmed.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/i,
  );
  if (blobMatch) {
    return `https://raw.githubusercontent.com/${blobMatch[1]}/${blobMatch[2]}/${blobMatch[3]}/${blobMatch[4]}`;
  }

  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const cleanPath = trimmed.replace(/^\.?\//, "").replace(/^\/+/, "");
  return `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${cleanPath}`;
}

function isNonShowcaseImage(
  rawUrl: string,
  width: number | null,
  height: number | null,
): boolean {
  const lower = rawUrl.toLowerCase();
  if (BADGE_URL_PATTERNS.some((pattern) => lower.includes(pattern))) {
    return true;
  }
  if ((width !== null && width < 160) || (height !== null && height < 160)) {
    return true;
  }
  return /(^|\/)(icons?|favicon)s?\//i.test(rawUrl);
}

function parseNumericAttr(attrs: string, name: string): number | null {
  const match = attrs.match(
    new RegExp(`\\b${name}\\s*=\\s*(?:"(\\d+)"|'(\\d+)'|(\\d+))`, "i"),
  );
  const raw = match?.[1] ?? match?.[2] ?? match?.[3];
  if (!raw) return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
}

function extractReadmeImage(
  markdown: string,
  owner: string,
  repo: string,
): { src: string; alt: string | null } | null {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "");

  interface ImageCandidate {
    index: number;
    rawUrl: string;
    alt: string;
    width: number | null;
    height: number | null;
  }

  const candidates: ImageCandidate[] = [];

  for (const match of stripped.matchAll(
    /!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g,
  )) {
    candidates.push({
      index: match.index ?? 0,
      rawUrl: match[2],
      alt: match[1],
      width: null,
      height: null,
    });
  }

  for (const match of stripped.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = match[1];
    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/i);
    const rawUrl = srcMatch?.[1] ?? srcMatch?.[2];
    if (!rawUrl) continue;

    const altMatch = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    candidates.push({
      index: match.index ?? 0,
      rawUrl,
      alt: altMatch?.[1] ?? altMatch?.[2] ?? "",
      width: parseNumericAttr(attrs, "width"),
      height: parseNumericAttr(attrs, "height"),
    });
  }

  candidates.sort((a, b) => a.index - b.index);

  for (const candidate of candidates) {
    if (
      isNonShowcaseImage(candidate.rawUrl, candidate.width, candidate.height)
    ) {
      continue;
    }
    const resolved = normalizeReadmeImageUrl(candidate.rawUrl, owner, repo);
    if (!resolved) continue;
    const alt = candidate.alt ? cleanText(candidate.alt) : "";
    return { src: resolved, alt: alt || null };
  }

  return null;
}

function cleanMarkdownInline(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractReadmeSummary(markdown: string): string | null {
  const withoutBlocks = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  const paragraphs: string[] = [];
  let current: string[] = [];

  const flush = () => {
    if (current.length > 0) {
      paragraphs.push(current.join(" "));
      current = [];
    }
  };

  for (const rawLine of withoutBlocks.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flush();
      continue;
    }
    if (
      /^#{1,6}\s/.test(line) ||
      /^[-*_]{3,}$/.test(line) ||
      /^>/.test(line) ||
      /^\|/.test(line) ||
      /^([-*+]|\d+\.)\s/.test(line) ||
      /^(\[!\[|!\[|<img\b|<a\b[^>]*>\s*<img\b|<\/?[a-z])/i.test(line)
    ) {
      flush();
      continue;
    }
    current.push(line);
  }
  flush();

  for (const paragraph of paragraphs) {
    const cleaned = cleanMarkdownInline(paragraph);
    if (cleaned.length >= 25) return cleaned;
  }

  return null;
}

function resolveProjectDescription(
  rawDescription: string,
  projectName: string,
  readme: string | null,
): string {
  const trimmed = rawDescription.trim();
  const isTrivial =
    !trimmed || trimmed.toLowerCase() === projectName.toLowerCase();
  if (!isTrivial) return trimmed;
  return (readme ? extractReadmeSummary(readme) : null) ?? trimmed;
}

async function withDetails(project: BaseProject): Promise<GitHubProject> {
  if (
    project.tech &&
    project.tech.length > 0 &&
    project.demo !== undefined &&
    project.archived !== undefined
  ) {
    const readme = await fetchReadmeMarkdown(project.owner, project.name);
    const readmeMedia = readme
      ? extractReadmeImage(readme, project.owner, project.name)
      : null;

    return {
      name: project.name,
      owner: project.owner,
      url: project.url,
      description: resolveProjectDescription(
        project.description,
        project.name,
        readme,
      ),
      stars: project.stars,
      forks: project.forks,
      language: project.language,
      demo: project.demo,
      tech: project.tech,
      archived: project.archived,
      pushedAt: project.pushedAt ?? null,
      readmeImage: readmeMedia?.src ?? null,
      readmeImageAlt: readmeMedia?.alt ?? null,
    };
  }

  const api = `https://api.github.com/repos/${project.owner}/${project.name}`;

  interface RepoDetail {
    description?: string | null;
    homepage?: string | null;
    stargazers_count?: number;
    forks_count?: number;
    archived?: boolean;
    pushed_at?: string | null;
  }

  const [repo, languages, readme] = await Promise.all([
    fetchJson<RepoDetail>(api),
    fetchJson<Record<string, number>>(`${api}/languages`),
    fetchReadmeMarkdown(project.owner, project.name),
  ]);

  const readmeMedia = readme
    ? extractReadmeImage(readme, project.owner, project.name)
    : null;

  const demoUrl = repo?.homepage?.trim() ?? project.demo?.trim();
  const demo = demoUrl && /^https?:\/\//.test(demoUrl) ? demoUrl : null;

  const entries = Object.entries(languages ?? {}).filter(
    ([, bytes]) => typeof bytes === "number" && bytes > 0,
  );
  const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  const parsedTech =
    totalBytes > 0
      ? entries
          .filter(([, bytes]) => bytes / totalBytes >= MIN_LANGUAGE_SHARE)
          .sort((a, b) => b[1] - a[1])
          .map(([name]) => LANGUAGE_NAMES[name] ?? name)
      : [];

  return {
    name: project.name,
    owner: project.owner,
    url: project.url,
    description: resolveProjectDescription(
      repo?.description ?? project.description,
      project.name,
      readme,
    ),
    stars:
      typeof repo?.stargazers_count === "number"
        ? repo.stargazers_count
        : project.stars,
    forks:
      typeof repo?.forks_count === "number" ? repo.forks_count : project.forks,
    language: project.language,
    demo,
    tech:
      parsedTech.length > 0
        ? parsedTech
        : project.language
          ? [project.language]
          : [],
    archived: repo?.archived ?? project.archived ?? false,
    pushedAt: repo?.pushed_at ?? project.pushedAt ?? null,
    readmeImage: readmeMedia?.src ?? null,
    readmeImageAlt: readmeMedia?.alt ?? null,
  };
}

function cleanText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchPinnedProjects(
  username: string,
  limit: number,
): Promise<GitHubProject[]> {
  const sources = [fromGraphQL, fromProfilePage, fromRestApi];
  for (const source of sources) {
    try {
      const projects = await source(username);
      if (projects.length > 0) {
        return await Promise.all(projects.slice(0, limit).map(withDetails));
      }
    } catch {
      // try next fallback source
    }
  }
  return [];
}

export function getPinnedProjects(
  username: string,
  limit: number,
): Promise<GitHubProject[]> {
  return unstable_cache(
    () => fetchPinnedProjects(username, limit),
    ["github-pinned-projects-v2", username, String(limit)],
    { revalidate: REVALIDATE_SECONDS },
  )();
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
  tooltip: string;
}

export interface ContributionMonthLabel {
  label: string;
  weekIndex: number;
}

export interface ContributionCalendar {
  total: number;
  weeks: (ContributionDay | null)[][];
  months: ContributionMonthLabel[];
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const GRAPHQL_LEVEL_MAP: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function clampLevel(value: number): ContributionLevel {
  if (value <= 0) return 0;
  if (value === 1) return 1;
  if (value === 2) return 2;
  if (value === 3) return 3;
  return 4;
}

function formatDayTooltip(date: string, count: number): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  const formatted = Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
  if (count === 0) return `No contributions on ${formatted}`;
  return `${count} ${count === 1 ? "contribution" : "contributions"} on ${formatted}`;
}

function buildMonthLabels(
  weeks: (ContributionDay | null)[][],
): ContributionMonthLabel[] {
  const labels: ContributionMonthLabel[] = [];
  let prevMonth = -1;

  for (let weekIndex = 0; weekIndex < weeks.length; weekIndex++) {
    const firstDay = weeks[weekIndex].find(
      (day): day is ContributionDay => day !== null,
    );
    if (!firstDay) continue;

    const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
    if (Number.isNaN(month)) continue;

    if (month !== prevMonth) {
      prevMonth = month;
      const prev = labels[labels.length - 1];
      if (prev && weekIndex - prev.weekIndex < 3) {
        if (prev.weekIndex === 0) {
          labels[labels.length - 1] = {
            label: MONTH_NAMES[month],
            weekIndex,
          };
        }
        continue;
      }
      if (weekIndex === 0) {
        // Leave out partial leading month at week 0 if week 1–3 starts next month.
        const upcoming = weeks.slice(1, 4).some((col) =>
          col.some((day) => {
            if (!day) return false;
            return new Date(`${day.date}T00:00:00Z`).getUTCMonth() !== month;
          }),
        );
        if (upcoming) continue;
      }
      labels.push({ label: MONTH_NAMES[month], weekIndex });
    }
  }

  return labels;
}

async function fetchCalendarFromGraphQL(
  username: string,
): Promise<ContributionCalendar | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const query = `
    query ($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }`;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      ...HEADERS,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return null;

  interface GraphQLDay {
    date: string;
    contributionCount: number;
    contributionLevel: string;
  }

  const json = (await res.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number;
            weeks: Array<{ contributionDays: GraphQLDay[] }>;
          };
        };
      };
    };
  };

  const calendar =
    json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;

  const weeks: (ContributionDay | null)[][] = calendar.weeks.map((week) => {
    const column: (ContributionDay | null)[] = Array.from(
      { length: 7 },
      () => null,
    );
    for (const day of week.contributionDays) {
      const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      if (Number.isNaN(weekday)) continue;
      column[weekday] = {
        date: day.date,
        count: day.contributionCount,
        level: GRAPHQL_LEVEL_MAP[day.contributionLevel] ?? 0,
        tooltip: formatDayTooltip(day.date, day.contributionCount),
      };
    }
    return column;
  });

  return {
    total: calendar.totalContributions,
    weeks,
    months: buildMonthLabels(weeks),
  };
}

async function fetchCalendarFromWeb(
  username: string,
): Promise<ContributionCalendar | null> {
  const res = await fetch(
    `https://github.com/users/${username}/contributions`,
    {
      headers: HEADERS,
      next: { revalidate: REVALIDATE_SECONDS },
    },
  );
  if (!res.ok) return null;

  const html = await res.text();
  const totalMatch = html.match(
    /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i,
  );
  const parsedTotal = totalMatch
    ? Number(totalMatch[1].replaceAll(",", ""))
    : 0;

  const tips = new Map<string, string>();
  for (const match of html.matchAll(
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g,
  )) {
    tips.set(match[1], cleanText(match[2]));
  }

  const days: ContributionDay[] = [];
  for (const match of html.matchAll(/<td\b([^>]*)>/g)) {
    const attrs = match[1];
    const date = attrs.match(/data-date="([^"]+)"/)?.[1];
    const rawLevel = attrs.match(/data-level="([^"]+)"/)?.[1];
    const id = attrs.match(/\bid="([^"]+)"/)?.[1];
    if (!date || rawLevel === undefined) continue;

    const tipText = id ? (tips.get(id) ?? "") : "";
    const countMatch = tipText.match(/^(\d[\d,]*)\s+contribution/i);
    const count = countMatch ? Number(countMatch[1].replaceAll(",", "")) : 0;

    days.push({
      date,
      count,
      level: clampLevel(Number(rawLevel)),
      tooltip: formatDayTooltip(date, count),
    });
  }

  if (days.length === 0) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const padded: (ContributionDay | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...days,
  ];

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const col = padded.slice(i, i + 7);
    while (col.length < 7) col.push(null);
    weeks.push(col);
  }

  const sumCounts = days.reduce((sum, day) => sum + day.count, 0);

  return {
    total: parsedTotal > 0 ? parsedTotal : sumCounts,
    weeks,
    months: buildMonthLabels(weeks),
  };
}

async function fetchContributionCalendar(
  username: string,
): Promise<ContributionCalendar | null> {
  try {
    const fromGraphql = await fetchCalendarFromGraphQL(username);
    if (fromGraphql) return fromGraphql;
  } catch {
    // fall back to public GitHub contributions calendar
  }

  try {
    return await fetchCalendarFromWeb(username);
  } catch {
    return null;
  }
}

export function getContributionCalendar(
  username: string,
): Promise<ContributionCalendar | null> {
  return unstable_cache(
    () => fetchContributionCalendar(username),
    ["github-contributions", username],
    { revalidate: REVALIDATE_SECONDS },
  )();
}

export interface MergedPullRequest {
  title: string;
  url: string;
  repo: string;
  owner: string;
  repoName: string;
  ownerAvatar: string;
  mergedAt: string;
  additions: number;
  deletions: number;
}

const FALLBACK_MERGED_PRS: Array<{
  title: string;
  url: string;
  repo: string;
  mergedAt: string;
}> = [
  {
    title: "fix(cleaner): open on the start page again after a finished clean",
    url: "https://github.com/vorssaint/vorssaint-utils/pull/4681",
    repo: "vorssaint/vorssaint-utils",
    mergedAt: "2026-12-13T07:34:42Z",
  },
  {
    title:
      "fix(config): keep the ACL and extended attributes of config.yaml on macOS",
    url: "https://github.com/version-fox/vfox/pull/890",
    repo: "version-fox/vfox",
    mergedAt: "2026-12-03T08:42:06Z",
  },
  {
    title:
      "fix(admin): config summary shows the reverse proxy auth header when it is disabled",
    url: "https://github.com/go-gitea/gitea/pull/40618",
    repo: "go-gitea/gitea",
    mergedAt: "2026-12-03T02:01:22Z",
  },
];

async function resolveOwnerAvatar(owner: string): Promise<string> {
  const direct = `https://github.com/${owner}.png?size=64`;
  try {
    const res = await fetch(direct, {
      headers: HEADERS,
      redirect: "manual",
      next: { revalidate: REVALIDATE_SECONDS },
    });
    const location = res.headers.get("location");
    if (location && /^https:\/\//.test(location)) return location;
  } catch {
    // fall back to github.com avatar redirect
  }
  return direct;
}

async function fetchDiffLineCounts(
  htmlUrl: string,
): Promise<{ additions: number; deletions: number }> {
  try {
    const res = await fetch(`${htmlUrl}.diff`, {
      headers: HEADERS,
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return { additions: 0, deletions: 0 };

    const diff = await res.text();
    let additions = 0;
    let deletions = 0;
    for (const line of diff.split("\n")) {
      if (line.startsWith("+") && !line.startsWith("+++ ")) additions++;
      else if (line.startsWith("-") && !line.startsWith("--- ")) deletions++;
    }
    return { additions, deletions };
  } catch {
    return { additions: 0, deletions: 0 };
  }
}

async function fetchMergedPrsFromGraphQL(
  username: string,
): Promise<MergedPullRequest[] | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const searchQuery = `is:pr is:merged author:${username} -user:${username}`;
  const query = `
    query ($q: String!) {
      search(query: $q, type: ISSUE, first: 50) {
        nodes {
          ... on PullRequest {
            title
            url
            mergedAt
            additions
            deletions
            repository {
              name
              nameWithOwner
              owner {
                login
                avatarUrl(size: 64)
              }
            }
          }
        }
      }
    }`;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      ...HEADERS,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { q: searchQuery } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return null;

  interface GraphQLPrNode {
    title?: string;
    url?: string;
    mergedAt?: string;
    additions?: number;
    deletions?: number;
    repository?: {
      name: string;
      nameWithOwner: string;
      owner: { login: string; avatarUrl: string };
    };
  }

  const json = (await res.json()) as {
    data?: { search?: { nodes?: GraphQLPrNode[] } };
  };
  const nodes = json.data?.search?.nodes ?? [];

  return nodes
    .filter((n): n is Required<GraphQLPrNode> =>
      Boolean(n.title && n.url && n.mergedAt && n.repository),
    )
    .map((node) => ({
      title: node.title,
      url: node.url,
      repo: node.repository.nameWithOwner,
      owner: node.repository.owner.login,
      repoName: node.repository.name,
      ownerAvatar: node.repository.owner.avatarUrl,
      mergedAt: node.mergedAt,
      additions: node.additions,
      deletions: node.deletions,
    }))
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
}

async function enrichRestPr(item: {
  title: string;
  url: string;
  repo: string;
  mergedAt: string;
  apiUrl?: string;
}): Promise<MergedPullRequest> {
  const [owner, repoName] = item.repo.split("/");

  interface RestPrDetail {
    additions?: number;
    deletions?: number;
    merged_at?: string | null;
    base?: { repo?: { owner?: { avatar_url?: string } } };
  }

  const prDetail = item.apiUrl
    ? await fetchJson<RestPrDetail>(item.apiUrl)
    : null;

  const hasApiDiff =
    typeof prDetail?.additions === "number" &&
    typeof prDetail?.deletions === "number";

  const [diffStats, ownerAvatar] = await Promise.all([
    hasApiDiff
      ? Promise.resolve({
          additions: prDetail.additions ?? 0,
          deletions: prDetail.deletions ?? 0,
        })
      : fetchDiffLineCounts(item.url),
    prDetail?.base?.repo?.owner?.avatar_url
      ? Promise.resolve(prDetail.base.repo.owner.avatar_url)
      : resolveOwnerAvatar(owner),
  ]);

  return {
    title: item.title,
    url: item.url,
    repo: item.repo,
    owner,
    repoName: repoName ?? item.repo,
    ownerAvatar,
    mergedAt: prDetail?.merged_at ?? item.mergedAt,
    additions: diffStats.additions,
    deletions: diffStats.deletions,
  };
}

async function fetchMergedPrsFromRest(
  username: string,
): Promise<MergedPullRequest[]> {
  const q = encodeURIComponent(
    `is:pr is:merged author:${username} -user:${username}`,
  );
  const res = await fetch(
    `https://api.github.com/search/issues?q=${q}&sort=updated&order=desc&per_page=30`,
    {
      headers: apiHeaders(),
      next: { revalidate: REVALIDATE_SECONDS },
    },
  );

  interface SearchIssueItem {
    title: string;
    html_url: string;
    repository_url: string;
    closed_at: string | null;
    pull_request?: { url?: string; merged_at?: string | null };
  }

  if (res.ok) {
    const json = (await res.json()) as { items?: SearchIssueItem[] };
    const items = json.items ?? [];
    if (items.length > 0) {
      const enriched = await Promise.all(
        items.map((item) =>
          enrichRestPr({
            title: item.title,
            url: item.html_url,
            repo: item.repository_url.replace(
              "https://api.github.com/repos/",
              "",
            ),
            mergedAt:
              item.pull_request?.merged_at ??
              item.closed_at ??
              new Date().toISOString(),
            apiUrl: item.pull_request?.url,
          }),
        ),
      );
      return enriched.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
    }
  }

  if (username.toLowerCase() === "7eshaan") {
    const fallback = await Promise.all(
      FALLBACK_MERGED_PRS.map((pr) => enrichRestPr(pr)),
    );
    return fallback.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
  }

  return [];
}

async function fetchMergedPullRequests(
  username: string,
): Promise<MergedPullRequest[]> {
  try {
    const fromGraphql = await fetchMergedPrsFromGraphQL(username);
    if (fromGraphql && fromGraphql.length > 0) return fromGraphql;
  } catch {
    // fall back to REST search + diff stats
  }

  try {
    return await fetchMergedPrsFromRest(username);
  } catch {
    return [];
  }
}

export function getMergedPullRequests(
  username: string,
): Promise<MergedPullRequest[]> {
  return unstable_cache(
    () => fetchMergedPullRequests(username),
    ["github-merged-prs", username],
    { revalidate: REVALIDATE_SECONDS },
  )();
}
