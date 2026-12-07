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

async function withDetails(project: BaseProject): Promise<GitHubProject> {
  if (
    project.tech &&
    project.tech.length > 0 &&
    project.demo !== undefined &&
    project.archived !== undefined
  ) {
    return {
      name: project.name,
      owner: project.owner,
      url: project.url,
      description: project.description,
      stars: project.stars,
      forks: project.forks,
      language: project.language,
      demo: project.demo,
      tech: project.tech,
      archived: project.archived,
      pushedAt: project.pushedAt ?? null,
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

  const [repo, languages] = await Promise.all([
    fetchJson<RepoDetail>(api),
    fetchJson<Record<string, number>>(`${api}/languages`),
  ]);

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
    description: repo?.description ?? project.description,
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
    ["github-pinned-projects", username, String(limit)],
    { revalidate: REVALIDATE_SECONDS },
  )();
}
