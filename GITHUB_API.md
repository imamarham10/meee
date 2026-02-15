# GitHub API Documentation

## Overview
Comprehensive GitHub API that provides all details about a GitHub user including profile, repositories, pinned repos, contribution heatmap, and statistics.

## Setup

### 1. Get GitHub Personal Access Token
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token with these scopes:
   - `public_repo`
   - `read:user`
   - `read:org`
3. Copy the token

### 2. Configure Environment Variables
Add to your `.env` file:
```bash
GITHUB_TOKEN=your_github_personal_access_token_here
GITHUB_USERNAME=imamarham10
```

## API Endpoints

Base URL: `http://localhost:3001/github`

### 1. Get Profile
**GET** `/github/profile?username=<username>`

Returns complete GitHub profile information.

**Response:**
```json
{
  "login": "imamarham10",
  "name": "Mohammad Arham Imam",
  "avatar_url": "https://avatars.githubusercontent.com/...",
  "bio": "Full-stack Software Engineer...",
  "company": "Programming Pathshala",
  "location": "India",
  "email": "example@email.com",
  "blog": "https://yourwebsite.com",
  "public_repos": 42,
  "public_gists": 5,
  "followers": 150,
  "following": 80,
  "created_at": "2020-01-01T00:00:00Z"
}
```

### 2. Get All Repositories
**GET** `/github/repos?username=<username>`

Returns all public repositories sorted by most recently updated.

**Response:**
```json
[
  {
    "name": "portfolio",
    "description": "Personal portfolio website",
    "html_url": "https://github.com/...",
    "stargazers_count": 25,
    "forks_count": 5,
    "language": "TypeScript",
    "topics": ["nextjs", "portfolio", "react"],
    "updated_at": "2024-01-15T10:30:00Z",
    "homepage": "https://portfolio.com"
  }
]
```

### 3. Get Pinned Repositories
**GET** `/github/pinned-repos?username=<username>`

Returns up to 6 pinned repositories.

**Response:**
```json
[
  {
    "name": "kickpik",
    "description": "SaaS platform for event management",
    "html_url": "https://github.com/...",
    "stargazers_count": 50,
    "forks_count": 10,
    "language": "TypeScript",
    "language_color": "#3178c6",
    "topics": ["saas", "events", "nextjs"],
    "updated_at": "2024-01-15T10:30:00Z",
    "homepage": "https://kickpik.com"
  }
]
```

### 4. Get Contribution Heatmap
**GET** `/github/contributions?username=<username>`

Returns contribution data for the heatmap visualization (last 365 days).

**Response:**
```json
{
  "totalContributions": 1250,
  "weeks": [
    {
      "contributionDays": [
        {
          "contributionCount": 5,
          "date": "2024-01-01",
          "contributionLevel": "SECOND_QUARTILE"
        }
      ]
    }
  ],
  "days": [
    {
      "date": "2024-01-01",
      "count": 5,
      "level": 2
    }
  ]
}
```

**Contribution Levels:**
- `0` - None
- `1` - First Quartile (Low)
- `2` - Second Quartile (Medium)
- `3` - Third Quartile (High)
- `4` - Fourth Quartile (Very High)

### 5. Get Statistics
**GET** `/github/stats?username=<username>`

Returns aggregated statistics.

**Response:**
```json
{
  "totalRepos": 42,
  "totalStars": 350,
  "totalForks": 80,
  "totalContributions": 1250,
  "followers": 150,
  "following": 80,
  "topLanguages": [
    { "language": "TypeScript", "count": 20 },
    { "language": "JavaScript", "count": 15 },
    { "language": "Java", "count": 5 },
    { "language": "Python", "count": 2 }
  ]
}
```

### 6. Get All GitHub Data
**GET** `/github/all?username=<username>`

Returns all GitHub data in a single request (profile + repos + pinned + contributions + stats).

**Response:**
```json
{
  "profile": { ... },
  "repos": [ ... ],
  "pinnedRepos": [ ... ],
  "contributions": { ... },
  "stats": { ... }
}
```

## Usage Examples

### Basic Request (uses default username from env)
```bash
curl http://localhost:3001/github/profile
```

### Request with specific username
```bash
curl http://localhost:3001/github/profile?username=octocat
```

### Get everything at once
```bash
curl http://localhost:3001/github/all
```

## Frontend Integration

### React/Next.js Example
```typescript
// Fetch all GitHub data
const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/github/all`);
const data = await response.json();

// data.profile - Profile info
// data.repos - All repositories
// data.pinnedRepos - Pinned repositories
// data.contributions - Contribution heatmap
// data.stats - Aggregated statistics
```

### Display Contribution Heatmap
```typescript
const { contributions } = data;

// Use contributions.days for heatmap visualization
contributions.days.forEach(day => {
  const color = getColorForLevel(day.level);
  // Render heatmap cell with appropriate color
});
```

## Rate Limiting

GitHub API has rate limits:
- **Authenticated requests**: 5,000 requests per hour
- **Unauthenticated requests**: 60 requests per hour

This API uses authenticated requests with your personal access token, giving you 5,000 requests/hour.

## Technologies Used

- **GitHub REST API** - For profile, repos
- **GitHub GraphQL API** - For pinned repos and contributions
- **NestJS** - Backend framework
- **TypeScript** - Type safety

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request (invalid username, etc.)
- `500` - Internal Server Error

Error response format:
```json
{
  "statusCode": 400,
  "message": "Failed to fetch GitHub profile",
  "error": "Bad Request"
}
```

## Notes

- Username parameter is optional - defaults to `GITHUB_USERNAME` from environment
- All dates are in ISO 8601 format
- Repositories are sorted by most recently updated
- Pinned repos return up to 6 items (GitHub's limit)
- Contribution data is for the last 365 days
