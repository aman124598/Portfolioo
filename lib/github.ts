export interface GitHubPinnedProject {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
  featured: boolean;
}

interface GraphQLTopicNode {
  topic?: {
    name?: string | null;
  } | null;
}

interface GraphQLRepository {
  name?: string | null;
  description?: string | null;
  url?: string | null;
  homepageUrl?: string | null;
  stargazerCount?: number | null;
  primaryLanguage?: {
    name?: string | null;
  } | null;
  repositoryTopics?: {
    nodes?: GraphQLTopicNode[] | null;
  } | null;
  owner?: {
    login?: string | null;
  } | null;
}

const pinnedRepositoriesQuery = `
  query PinnedRepositories($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            homepageUrl
            stargazerCount
            primaryLanguage {
              name
            }
            repositoryTopics(first: 10) {
              nodes {
                topic {
                  name
                }
              }
            }
            owner {
              login
            }
          }
        }
      }
    }
  }
`;

function buildGithubImage(owner: string, repo: string): string {
  return `https://opengraph.githubassets.com/1/${owner}/${repo}`;
}

function uniqueStrings(values: Array<string | null | undefined>): string[] {
  return [...new Set(values.filter((value): value is string => Boolean(value && value.trim())))];
}

function buildTechStack(repo: GraphQLRepository): string[] {
  const topics = repo.repositoryTopics?.nodes?.map((node) => node.topic?.name ?? null) ?? [];
  const language = repo.primaryLanguage?.name ? [repo.primaryLanguage.name] : [];
  return uniqueStrings([...language, ...topics]).slice(0, 5);
}

function formatDescription(repo: GraphQLRepository): string {
  const parts: string[] = [];

  if (repo.description) {
    parts.push(repo.description.trim());
  }

  if (typeof repo.stargazerCount === 'number') {
    parts.push(`${repo.stargazerCount} star${repo.stargazerCount === 1 ? '' : 's'}`);
  }

  return parts.join(' • ');
}

export async function getPinnedGitHubProjects(): Promise<GitHubPinnedProject[]> {
  const username = process.env.GITHUB_USERNAME || 'aman124598';
  const token = process.env.GITHUB_TOKEN;

  if (!username) {
    return [];
  }

  const fetchPinnedRepositories = async (authToken?: string) => {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        'Content-Type': 'application/json',
        'User-Agent': 'Portfolioo',
      },
      body: JSON.stringify({
        query: pinnedRepositoriesQuery,
        variables: { login: username },
      }),
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`GitHub GraphQL request failed with status ${response.status}`);
    }

    const payload = await response.json();
    if (payload.errors?.length) {
      throw new Error(JSON.stringify(payload.errors));
    }

    const repositories: GraphQLRepository[] = payload?.data?.user?.pinnedItems?.nodes ?? [];

    return repositories
      .filter((repo): repo is GraphQLRepository => Boolean(repo?.name && repo?.owner?.login))
      .map((repo) => {
        const owner = repo.owner?.login ?? username;
        const name = repo.name ?? 'Untitled repository';

        return {
          title: name,
          description: formatDescription(repo) || 'Pinned GitHub repository',
          image: buildGithubImage(owner, name),
          tech: buildTechStack(repo),
          github: repo.url || `https://github.com/${owner}/${name}`,
          live: repo.homepageUrl || '#',
          featured: true,
        };
      });
  };

  try {
    const projects = await fetchPinnedRepositories(token || undefined);
    if (projects.length > 0) {
      return projects;
    }

    if (token) {
      return await fetchPinnedRepositories();
    }

    return [];
  } catch (error) {
    console.error('Failed to fetch pinned GitHub projects:', error);

    if (token) {
      try {
        return await fetchPinnedRepositories();
      } catch (fallbackError) {
        console.error('Public GitHub fallback failed:', fallbackError);
      }
    }

    return [];
  }
}
