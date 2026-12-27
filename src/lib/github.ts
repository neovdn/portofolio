import { ContributionWeek, GithubData, GithubRepo } from "@/types";
import { githubData as defaultGithubData } from "@/data/portfolioData";

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const REVALIDATE_SECONDS = 3600;

interface GraphQLResponse {
  data?: {
    user?: {
      login: string;
      url: string;
      repositories: {
        nodes: {
          name: string;
          primaryLanguage: { name: string } | null;
          pushedAt: string;
          url: string;
        }[];
      };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              contributionCount: number;
              contributionLevel: string;
              date: string;
              weekday: number;
            }[];
          }[];
        };
      };
    };
  };
  errors?: { message: string }[];
}

interface RestRepo {
  name: string;
  language: string | null;
  html_url: string;
  pushed_at: string;
}

type LiveRepo = Pick<GithubRepo, "name" | "url" | "pushedAt"> & { language: string | null };

const GITHUB_GRAPHQL_QUERY = `
query GetUserContributionsAndRepos($username: String!) {
  user(login: $username) {
    login
    url
    repositories(first: 100, orderBy: {field: PUSHED_AT, direction: DESC}, privacy: PUBLIC, ownerAffiliations: OWNER) {
      nodes {
        name
        primaryLanguage {
          name
        }
        pushedAt
        url
      }
    }
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            contributionLevel
            date
            weekday
          }
        }
      }
    }
  }
}
`;

/** Isi repo pilihan dengan data terbaru. Deskripsinya tetap dari portfolioData. */
function mergeRepos(live: LiveRepo[]): GithubRepo[] {
  return defaultGithubData.featuredRepos.map((repo) => {
    const match = live.find((r) => r.name === repo.name);
    if (!match) return repo;
    return {
      ...repo,
      url: match.url,
      language: match.language ?? repo.language,
      pushedAt: match.pushedAt,
    };
  });
}

/** Kalender kontribusi dan repo lewat GraphQL. Butuh token yang masih berlaku. */
async function fetchWithToken(username: string, token: string): Promise<GithubData | null> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "portfolio-site",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query: GITHUB_GRAPHQL_QUERY, variables: { username } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    const hint =
      res.status === 401 ? " GITHUB_TOKEN ditolak, kemungkinan kedaluwarsa atau dicabut." : "";
    console.error(`[github] GraphQL gagal dengan status ${res.status}.${hint}`);
    return null;
  }

  const json: GraphQLResponse = await res.json();
  const user = json.data?.user;
  if (!user) {
    console.error("[github] GraphQL tanpa data user:", json.errors?.map((e) => e.message));
    return null;
  }

  const calendar = user.contributionsCollection.contributionCalendar;
  const weeks: ContributionWeek[] = calendar.weeks.map((week) => {
    // Tiap minggu punya 7 slot tetap (0 = Minggu) supaya barisnya sejajar
    const days: ContributionWeek["days"] = new Array(7).fill(null);
    for (const day of week.contributionDays) {
      days[day.weekday] = {
        date: day.date,
        count: day.contributionCount,
        level: LEVEL_MAP[day.contributionLevel] ?? 0,
        weekday: day.weekday,
      };
    }
    return { days };
  });

  return {
    username: user.login,
    profileUrl: user.url,
    totalContributions: calendar.totalContributions,
    featuredRepos: mergeRepos(
      user.repositories.nodes.map((r) => ({
        name: r.name,
        url: r.url,
        pushedAt: r.pushedAt,
        language: r.primaryLanguage?.name ?? null,
      }))
    ),
    contributionCalendar: { totalContributions: calendar.totalContributions, weeks },
  };
}

/** Cadangan tanpa token, jadi tidak ikut mati saat token kedaluwarsa. */
async function fetchPublic(username: string): Promise<GithubData | null> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
    {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" },
      next: { revalidate: REVALIDATE_SECONDS },
    }
  );

  if (!res.ok) {
    console.error(`[github] REST publik gagal dengan status ${res.status}.`);
    return null;
  }

  const repos: RestRepo[] = await res.json();
  return {
    ...defaultGithubData,
    username,
    profileUrl: `https://github.com/${username}`,
    featuredRepos: mergeRepos(
      repos.map((r) => ({
        name: r.name,
        url: r.html_url,
        pushedAt: r.pushed_at,
        language: r.language,
      }))
    ),
  };
}

/**
 * Data GitHub untuk halaman depan. Urutannya: GraphQL dengan token, lalu REST publik,
 * lalu daftar statis di portfolioData. Halaman tidak pernah gagal karena GitHub.
 */
export async function getGithubData(): Promise<GithubData> {
  const username = process.env.GITHUB_USERNAME || defaultGithubData.username;
  const token = process.env.GITHUB_TOKEN?.trim();

  try {
    if (token) {
      const data = await fetchWithToken(username, token);
      if (data) return data;
    } else {
      console.warn("[github] GITHUB_TOKEN kosong, kalender kontribusi tidak ditampilkan.");
    }
  } catch (error) {
    console.error("[github] GraphQL tidak bisa dihubungi:", error);
  }

  try {
    const data = await fetchPublic(username);
    if (data) return data;
  } catch (error) {
    console.error("[github] REST publik tidak bisa dihubungi:", error);
  }

  return defaultGithubData;
}
