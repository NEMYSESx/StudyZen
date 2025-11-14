# GenAI Next.js Production App

A production-grade Next.js app starter for generative AI applications, inspired by best practices from top open-source projects.

## Features
- Modern, scalable folder structure
- TypeScript, ESLint, Prettier, Husky
- API routes for GenAI endpoints
- Environment variable management
- Placeholder for authentication & rate limiting
- Testing setup (Jest/React Testing Library)
- Production-ready configs

## Folder Structure
```
/ (root)
├── app/                # Next.js app directory (pages, layouts, etc.)
├── components/         # Reusable UI components
├── lib/                # Utility libraries (API clients, helpers)
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── middleware/         # Middleware (auth, rate limiting)
├── public/             # Static assets
├── styles/             # Global and component styles
├── tests/              # Test files
├── .env.example        # Example environment variables
├── .eslintrc.json      # ESLint config
├── .prettierrc         # Prettier config
├── .husky/             # Husky git hooks
├── jest.config.js      # Jest config
├── next.config.js      # Next.js config
├── package.json        # Project metadata & scripts
├── tsconfig.json       # TypeScript config
└── README.md           # Project instructions
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Docker Desktop (for Tika server)

### Setup Steps
1. Clone the repo
2. Copy `.env.example` to `.env` and fill in secrets
3. Install dependencies: `npm install`
4. Start everything (Tika + Next.js): `start-all.bat`
   - Or start manually:
     - Start Tika: `docker-compose up -d tika`
     - Start Next.js: `npm run dev`

### Docker Setup
This project uses Docker to run the Apache Tika server. See [DOCKER_SETUP.md](./DOCKER_SETUP.md) for detailed Docker documentation.

## Best Practices
- Use environment variables for all secrets
- Commit only `.env.example`, never real secrets
- Write modular, typed components
- Use middleware for auth/rate limiting
- Write and run tests before deploying
- Use Husky to enforce code quality pre-commit

---

This layout is ready to scale for production GenAI apps.
