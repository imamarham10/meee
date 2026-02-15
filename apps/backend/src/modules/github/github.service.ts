import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface GithubRepo {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  updated_at: string;
  homepage: string;
}

export interface GithubProfile {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  company: string;
  location: string;
  email: string;
  blog: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

@Injectable()
export class GithubService {
  private readonly githubToken: string;
  private readonly defaultUsername: string;

  constructor(private configService: ConfigService) {
    this.githubToken = this.configService.get<string>('GITHUB_TOKEN') || '';
    this.defaultUsername = this.configService.get<string>('GITHUB_USERNAME') || '';
  }

  private getHeaders() {
    return {
      'Authorization': `Bearer ${this.githubToken}`,
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'Portfolio-App',
    };
  }

  async getProfile(username?: string): Promise<GithubProfile> {
    const user = username || this.defaultUsername;
    
    try {
      const response = await fetch(`https://api.github.com/users/${user}`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new HttpException(
          'Failed to fetch GitHub profile',
          HttpStatus.BAD_REQUEST,
        );
      }

      return await response.json();
    } catch (error) {
      throw new HttpException(
        'Error fetching GitHub profile',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getAllRepos(username?: string): Promise<GithubRepo[]> {
    const user = username || this.defaultUsername;
    
    try {
      const response = await fetch(
        `https://api.github.com/users/${user}/repos?sort=updated&per_page=100`,
        { headers: this.getHeaders() },
      );

      if (!response.ok) {
        throw new HttpException(
          'Failed to fetch repositories',
          HttpStatus.BAD_REQUEST,
        );
      }

      const repos = await response.json();
      
      return repos.map((repo: any) => ({
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        language: repo.language,
        topics: repo.topics || [],
        updated_at: repo.updated_at,
        homepage: repo.homepage,
      }));
    } catch (error) {
      throw new HttpException(
        'Error fetching repositories',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getPinnedRepos(username?: string): Promise<any> {
    const user = username || this.defaultUsername;
    
    // GitHub GraphQL API for pinned repos
    const query = `
      query {
        user(login: "${user}") {
          pinnedItems(first: 6, types: REPOSITORY) {
            nodes {
              ... on Repository {
                name
                description
                url
                stargazerCount
                forkCount
                primaryLanguage {
                  name
                  color
                }
                repositoryTopics(first: 10) {
                  nodes {
                    topic {
                      name
                    }
                  }
                }
                updatedAt
                homepageUrl
              }
            }
          }
        }
      }
    `;

    try {
      const response = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          ...this.getHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new HttpException(
          'Failed to fetch pinned repositories',
          HttpStatus.BAD_REQUEST,
        );
      }

      const data = await response.json();
      
      if (data.errors) {
        throw new HttpException(
          'GraphQL query failed',
          HttpStatus.BAD_REQUEST,
        );
      }

      return data.data.user.pinnedItems.nodes.map((repo: any) => ({
        name: repo.name,
        description: repo.description,
        html_url: repo.url,
        stargazers_count: repo.stargazerCount,
        forks_count: repo.forkCount,
        language: repo.primaryLanguage?.name,
        language_color: repo.primaryLanguage?.color,
        topics: repo.repositoryTopics.nodes.map((t: any) => t.topic.name),
        updated_at: repo.updatedAt,
        homepage: repo.homepageUrl,
      }));
    } catch (error) {
      console.error('Error fetching pinned repos:', error);
      throw new HttpException(
        'Error fetching pinned repositories',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getContributionHeatmap(username?: string): Promise<any> {
    const user = username || this.defaultUsername;
    
    const query = `
      query {
        user(login: "${user}") {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `;

    try {
      const response = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          ...this.getHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new HttpException(
          'Failed to fetch contributions',
          HttpStatus.BAD_REQUEST,
        );
      }

      const data = await response.json();
      
      if (data.errors) {
        throw new HttpException(
          'GraphQL query failed',
          HttpStatus.BAD_REQUEST,
        );
      }

      const calendar = data.data.user.contributionsCollection.contributionCalendar;
      
      const allDays: ContributionDay[] = [];
      calendar.weeks.forEach((week: any) => {
        week.contributionDays.forEach((day: any) => {
          allDays.push({
            date: day.date,
            count: day.contributionCount,
            level: this.getContributionLevel(day.contributionLevel),
          });
        });
      });

      return {
        totalContributions: calendar.totalContributions,
        weeks: calendar.weeks,
        days: allDays,
      };
    } catch (error) {
      console.error('Error fetching contributions:', error);
      throw new HttpException(
        'Error fetching contribution heatmap',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private getContributionLevel(level: string): number {
    const levels: { [key: string]: number } = {
      'NONE': 0,
      'FIRST_QUARTILE': 1,
      'SECOND_QUARTILE': 2,
      'THIRD_QUARTILE': 3,
      'FOURTH_QUARTILE': 4,
    };
    return levels[level] || 0;
  }

  async getStats(username?: string): Promise<any> {
    const user = username || this.defaultUsername;
    
    try {
      const [profile, repos, contributions] = await Promise.all([
        this.getProfile(user),
        this.getAllRepos(user),
        this.getContributionHeatmap(user),
      ]);

      const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
      const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
      
      const languageCount: { [key: string]: number } = {};
      repos.forEach(repo => {
        if (repo.language) {
          languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
        }
      });

      const topLanguages = Object.entries(languageCount)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([language, count]) => ({ language, count }));

      return {
        totalRepos: profile.public_repos,
        totalStars,
        totalForks,
        totalContributions: contributions.totalContributions,
        followers: profile.followers,
        following: profile.following,
        topLanguages,
      };
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw new HttpException(
        'Error fetching GitHub stats',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getAllGithubData(username?: string): Promise<any> {
    const user = username || this.defaultUsername;
    
    try {
      const [profile, repos, pinnedRepos, contributions, stats] = await Promise.all([
        this.getProfile(user),
        this.getAllRepos(user),
        this.getPinnedRepos(user),
        this.getContributionHeatmap(user),
        this.getStats(user),
      ]);

      return {
        profile,
        repos,
        pinnedRepos,
        contributions,
        stats,
      };
    } catch (error) {
      console.error('Error fetching all GitHub data:', error);
      throw new HttpException(
        'Error fetching all GitHub data',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
