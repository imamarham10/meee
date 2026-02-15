import { z } from 'zod';

export const profileSchema = z.object({
  id: z.string().cuid().optional(),
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  bio: z.string().max(500).optional(),
  avatar: z.string().url().optional(),
  githubUsername: z.string().max(39).optional(),
  mediumUsername: z.string().max(100).optional(),
  linkedinUrl: z.string().url().optional(),
  twitterHandle: z.string().max(15).optional(),
  resumeUrl: z.string().url().optional(),
  skills: z.array(z.string()).default([]),
});

export type ProfileSchema = z.infer<typeof profileSchema>;
