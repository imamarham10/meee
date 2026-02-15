import { Controller, Get, Query } from '@nestjs/common';
import { GithubService } from './github.service';

@Controller('github')
export class GithubController {
  constructor(private readonly githubService: GithubService) {}

  @Get('profile')
  async getProfile(@Query('username') username?: string) {
    return this.githubService.getProfile(username);
  }

  @Get('repos')
  async getAllRepos(@Query('username') username?: string) {
    return this.githubService.getAllRepos(username);
  }

  @Get('pinned-repos')
  async getPinnedRepos(@Query('username') username?: string) {
    return this.githubService.getPinnedRepos(username);
  }

  @Get('contributions')
  async getContributions(@Query('username') username?: string) {
    return this.githubService.getContributionHeatmap(username);
  }

  @Get('stats')
  async getStats(@Query('username') username?: string) {
    return this.githubService.getStats(username);
  }

  @Get('all')
  async getAllData(@Query('username') username?: string) {
    return this.githubService.getAllGithubData(username);
  }
}
