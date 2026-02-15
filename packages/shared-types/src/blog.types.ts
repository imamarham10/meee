export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  published: boolean;
  publishedAt?: Date;
  readTime?: number;
  views: number;
  createdAt: Date;
  updatedAt: Date;
  tags: Tag[];
}

export interface BlogPostListItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: Date;
  readTime?: number;
  views: number;
  tags: Tag[];
}

export interface BlogPostsResponse {
  posts: BlogPostListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface BlogPostResponse {
  post: BlogPost;
}

export interface CreateBlogPostDto {
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  published?: boolean;
  tags?: string[];
}

export interface UpdateBlogPostDto {
  title?: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  published?: boolean;
  tags?: string[];
}
