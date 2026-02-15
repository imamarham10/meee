import { z } from 'zod';

export const tagSchema = z.object({
  id: z.string().cuid().optional(),
  name: z.string().min(1).max(50),
  slug: z.string().min(1).max(50),
});

export const createBlogPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  excerpt: z.string().min(1, 'Excerpt is required').max(500),
  content: z.string().min(1, 'Content is required'),
  coverImage: z.string().url().optional(),
  published: z.boolean().default(false),
  tags: z.array(z.string()).optional(),
});

export const updateBlogPostSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  excerpt: z.string().min(1).max(500).optional(),
  content: z.string().min(1).optional(),
  coverImage: z.string().url().optional(),
  published: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export const blogPostQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  tag: z.string().optional(),
  search: z.string().optional(),
});

export type TagSchema = z.infer<typeof tagSchema>;
export type CreateBlogPostSchema = z.infer<typeof createBlogPostSchema>;
export type UpdateBlogPostSchema = z.infer<typeof updateBlogPostSchema>;
export type BlogPostQuerySchema = z.infer<typeof blogPostQuerySchema>;
