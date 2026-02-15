export interface Profile {
  id: string;
  name: string;
  email: string;
  bio?: string;
  avatar?: string;
  githubUsername?: string;
  mediumUsername?: string;
  linkedinUrl?: string;
  twitterHandle?: string;
  resumeUrl?: string;
  skills: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProfileResponse {
  profile: Profile;
}
