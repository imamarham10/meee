export interface MediumArticle {
  title: string;
  link: string;
  pubDate: Date;
  author: string;
  thumbnail?: string;
  description: string;
  categories: string[];
  guid: string;
}

export interface MediumArticlesResponse {
  articles: MediumArticle[];
  total: number;
}
