export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description?: string;
  htmlUrl: string;
  homepage?: string;
  language?: string;
  stargazersCount: number;
  forksCount: number;
  watchersCount: number;
  topics: string[];
  createdAt: Date;
  updatedAt: Date;
  pushedAt: Date;
  size: number;
  archived: boolean;
  disabled: boolean;
  visibility: 'public' | 'private';
}

export interface GithubReposResponse {
  repos: GithubRepo[];
  total: number;
}
