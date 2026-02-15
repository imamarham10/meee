import { Controller, Get, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MediumService } from './medium.service';
import { MediumArticlesResponse } from '@portfolio/shared-types';

@ApiTags('medium')
@Controller('medium')
export class MediumController {
  private readonly logger = new Logger(MediumController.name);

  constructor(private readonly mediumService: MediumService) {}

  @Get('articles')
  @ApiOperation({ summary: 'Get all Medium articles' })
  @ApiResponse({
    status: 200,
    description: 'Returns list of Medium articles',
  })
  @ApiResponse({
    status: 503,
    description: 'Service unavailable - Failed to fetch articles',
  })
  async getArticles(): Promise<MediumArticlesResponse> {
    this.logger.log('GET /medium/articles');
    const articles = await this.mediumService.getArticles();
    
    return {
      articles,
      total: articles.length,
    };
  }
}
