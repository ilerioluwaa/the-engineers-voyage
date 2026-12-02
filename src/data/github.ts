
export const githubConfig = {
  username: 'ilerioluwaa',

  profileUrl: 'https://github.com/ilerioluwaa',

  apiUrl: 'https://api.github.com',

  displayName: 'Shalom Olúkúnlé',

  professionalTitle: 'Software Engineer',

  featuredRepositories: [
    'ai-it-asset-management-system',
  ],
};

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  created_at: string;
  topics: string[];
  fork: boolean;
  archived: boolean;
}

export type RepositorySort =
  | 'updated'
  | 'stars'
  | 'name';

export default githubConfig;
