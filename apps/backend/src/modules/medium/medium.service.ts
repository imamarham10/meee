import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import Parser from 'rss-parser';
import axios from 'axios';
import NodeCache from 'node-cache';
import { MediumArticle } from '@portfolio/shared-types';

@Injectable()
export class MediumService {
  private readonly logger = new Logger(MediumService.name);
  private readonly parser: Parser;
  private readonly cache: NodeCache;
  private readonly cacheTTL: number;
  private readonly mediumUsername: string;

  constructor() {
    this.parser = new Parser({
      customFields: {
        item: ['thumbnail', 'content:encoded'],
      },
    });
    
    // Cache for 30 minutes (1800 seconds)
    this.cacheTTL = parseInt(process.env.CACHE_MEDIUM_TTL || '1800', 10);
    this.cache = new NodeCache({ stdTTL: this.cacheTTL });
    this.mediumUsername = process.env.MEDIUM_USERNAME || '@imamarham10';
    
    this.logger.log(`Initialized Medium service for user: ${this.mediumUsername}`);
  }

  async getArticles(): Promise<MediumArticle[]> {
    const cacheKey = 'medium_articles';
    
    // Check cache first
    const cachedArticles = this.cache.get<MediumArticle[]>(cacheKey);
    if (cachedArticles) {
      this.logger.log('Returning cached Medium articles');
      return cachedArticles;
    }

    try {
      const feedUrl = `https://medium.com/feed/${this.mediumUsername}`;
      this.logger.log(`Fetching Medium RSS feed from: ${feedUrl}`);
      
      const response = await axios.get(feedUrl, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; PortfolioBot/1.0)',
        },
      });

      const feed = await this.parser.parseString(response.data);
      
      const articles: MediumArticle[] = feed.items.map((item) => ({
        title: item.title || 'Untitled',
        link: item.link || '',
        pubDate: new Date(item.pubDate || new Date()),
        author: item.creator || item.author || 'Unknown',
        thumbnail: this.extractThumbnail(item),
        description: this.cleanDescription(item.contentSnippet || item.content || ''),
        categories: item.categories || [],
        guid: item.guid || item.link || '',
      }));

      // Cache the results
      this.cache.set(cacheKey, articles);
      this.logger.log(`Fetched and cached ${articles.length} Medium articles`);
      
      return articles;
    } catch (error) {
      this.logger.error('Failed to fetch Medium articles', error);
      
      // Return cached data if available, even if expired
      const staleCache = this.cache.get<MediumArticle[]>(cacheKey);
      if (staleCache) {
        this.logger.warn('Returning stale cached data due to fetch error');
        return staleCache;
      }
      
      throw new HttpException(
        'Failed to fetch Medium articles',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  private extractThumbnail(item: any): string | undefined {
    // Try to extract thumbnail from various possible fields
    if (item.thumbnail) {
      return item.thumbnail;
    }
    
    if (item['content:encoded']) {
      // Extract first image from content
      const imgMatch = item['content:encoded'].match(/<img[^>]+src="([^">]+)"/);
      if (imgMatch && imgMatch[1]) {
        return imgMatch[1];
      }
    }
    
    return undefined;
  }

  private cleanDescription(description: string): string {
    // Remove HTML tags and limit length
    const cleaned = description.replace(/<[^>]*>/g, '').trim();
    return cleaned.length > 300 ? cleaned.substring(0, 300) + '...' : cleaned;
  }

  clearCache(): void {
    this.cache.flushAll();
    this.logger.log('Medium articles cache cleared');
  }
}
