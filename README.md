# Personal Portfolio & Blog Platform

A modern full-stack personal portfolio website with integrated blogging platform, GitHub showcase, and Medium articles integration.

## 🚀 Tech Stack

### Frontend
- **Next.js 14+** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for components
- **Framer Motion** for animations

### Backend
- **NestJS** with Fastify adapter
- **Prisma ORM** for database
- **TypeScript** for type safety
- **Swagger** for API documentation

### Database
- **Vercel Postgres** or **Neon** (serverless PostgreSQL)

### Deployment
- **Vercel** for both frontend and backend

## 📁 Project Structure

```
personal-portfolio/
├── apps/
│   ├── frontend/          # Next.js application
│   └── backend/           # NestJS API
├── packages/
│   ├── shared-types/      # Shared TypeScript types
│   ├── validation-schemas/ # Shared Zod schemas
│   ├── typescript-config/  # Shared TypeScript configs
│   └── eslint-config/     # Shared ESLint configs
└── turbo.json             # Turborepo configuration
```

## 🛠️ Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker (for local database)

### Installation

```bash
# Install dependencies
npm install

# Start local database
docker-compose up -d

# Setup backend database
cd apps/backend
npx prisma generate
npx prisma migrate dev
npx prisma db seed

# Run development servers
cd ../..
npm run dev
```

The frontend will be available at `http://localhost:3000` and the backend at `http://localhost:3001`.

## 📝 Available Scripts

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps for production
- `npm run lint` - Lint all apps
- `npm run test` - Run tests
- `npm run clean` - Clean all build artifacts and node_modules

## 🚢 Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy with `vercel --prod`

### Environment Variables

See `.env.example` in each app directory.

## 📚 Features

- 🎨 Modern black & white theme with dark mode
- 📱 Fully responsive design
- ✨ Smooth animations
- 📝 Personal blog with rich text editor
- 🐙 GitHub repositories showcase
- 📄 Medium articles integration
- 🖼️ Media upload support
- 🚀 Optimized for performance

## 📄 License

MIT License - feel free to use this for your own portfolio!
