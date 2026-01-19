# Next.js + Bun Starter Template

A modern, AI-ready web application starter template featuring:

- **Next.js 15** with App Router and Turbopack
- **Bun** runtime and package manager
- **React 19** with Server Components
- **TypeScript** with strict mode
- **Tailwind CSS v4** for styling
- **AI-Ready** with CLAUDE.md configuration

## Quick Start

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Open http://localhost:3000
```

## Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes (backend)
│   │   │   ├── hello/         # GET/POST /api/hello
│   │   │   └── users/[id]/    # CRUD /api/users/:id
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   └── lib/                   # Shared utilities
├── .github/workflows/         # CI/CD workflows
│   ├── deploy-pages.yml       # GitHub Pages deployment
│   └── deploy-vercel.yml      # Vercel deployment
├── CLAUDE.md                  # AI agent configuration
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
└── tsconfig.json              # TypeScript configuration
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server with Turbopack |
| `bun run build` | Build for production |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run export` | Build static export for GitHub Pages |

## API Routes

The template includes example API routes demonstrating common patterns:

### GET /api/hello
```bash
curl http://localhost:3000/api/hello
# {"message":"Hello from the API!","timestamp":"2024-..."}
```

### POST /api/hello
```bash
curl -X POST http://localhost:3000/api/hello \
  -H "Content-Type: application/json" \
  -d '{"name": "World"}'
# {"message":"Hello, World!","timestamp":"2024-..."}
```

### GET /api/users/:id
```bash
curl http://localhost:3000/api/users/123
# {"id":"123","name":"User 123","email":"user123@example.com",...}
```

---

## Deployment

### Option 1: GitHub Pages (Static Frontend Only)

GitHub Pages hosts static files only. **API routes are automatically excluded** during the build process and will not be available.

> **Note:** The GitHub Actions workflow removes the `src/app/api` directory before building to ensure a clean static export. Your API code remains in the repository but is not deployed.

#### Setup Steps:

1. **Enable GitHub Pages in your repository:**
   - Go to Settings → Pages
   - Under "Build and deployment", select "GitHub Actions"

2. **Configure basePath (if needed):**

   If your repo is at `github.com/username/repo-name`, edit `next.config.ts`:
   ```ts
   const nextConfig: NextConfig = {
     ...(isGitHubPages && {
       output: "export",
       basePath: "/repo-name",  // ← Add your repo name
       images: { unoptimized: true },
     }),
   };
   ```

3. **Push to main branch:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

4. **Deployment triggers automatically** on push to `main` or `master`.

5. **View your site** at `https://username.github.io/repo-name`

#### Manual Deployment:
```bash
# Build static export
bun run export

# Output is in ./out directory
# Upload contents to any static hosting
```

---

### Option 2: Vercel (Full Stack with API Routes)

Vercel supports the full Next.js feature set including API routes, SSR, and edge functions.

#### Method A: Automatic (Recommended)

1. **Import project in Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select your GitHub repository
   - Vercel auto-detects Next.js configuration
   - Click "Deploy"

2. **That's it!** Vercel handles everything automatically.

#### Method B: GitHub Actions CI/CD

For more control over the deployment process:

1. **Install Vercel CLI locally:**
   ```bash
   bun add -g vercel
   ```

2. **Link your project:**
   ```bash
   vercel link
   ```
   This creates `.vercel/project.json` with your project settings.

3. **Get required tokens:**

   - **VERCEL_TOKEN**: Go to [vercel.com/account/tokens](https://vercel.com/account/tokens) → Create token
   - **VERCEL_ORG_ID**: Find in `.vercel/project.json` after linking
   - **VERCEL_PROJECT_ID**: Find in `.vercel/project.json` after linking

4. **Add secrets to GitHub:**
   - Go to your repo → Settings → Secrets and variables → Actions
   - Add these repository secrets:
     - `VERCEL_TOKEN`
     - `VERCEL_ORG_ID`
     - `VERCEL_PROJECT_ID`

5. **Push to trigger deployment:**
   ```bash
   git push origin main
   ```

6. **Features:**
   - **Production deploys** on push to `main`/`master`
   - **Preview deploys** on pull requests (with URL comment)
   - **Manual trigger** via workflow_dispatch

---

## Environment Variables

Create a `.env.local` file for local development:

```bash
# Server-side only (not exposed to browser)
DATABASE_URL=your-database-url
API_SECRET=your-secret-key

# Client-side (exposed to browser)
NEXT_PUBLIC_API_URL=https://api.example.com
```

For production:
- **Vercel**: Add variables in Project Settings → Environment Variables
- **GitHub Pages**: Only `NEXT_PUBLIC_*` variables work (baked at build time)

---

## AI-Ready Configuration

This template includes `CLAUDE.md` for AI-assisted development with Claude Code and similar tools.

### Agent Skills Integration

The project follows React best practices from Vercel Engineering. When AI agents work on this codebase, they will:

1. Follow established patterns in `CLAUDE.md`
2. Use Server Components by default
3. Apply performance optimizations
4. Maintain TypeScript strict mode

### Adding Agent Skills

To add skills from `agent-skills` repository:

1. Copy skill files to `.claude/skills/` directory
2. Reference skills in your `CLAUDE.md`
3. AI agents will automatically apply relevant rules

---

## Customization

### Adding New Pages

Create files in `src/app/`:

```tsx
// src/app/about/page.tsx
export default function AboutPage() {
  return <h1>About</h1>;
}
```

### Adding New API Routes

Create route handlers in `src/app/api/`:

```ts
// src/app/api/posts/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ posts: [] });
}
```

### Adding Components

Create components in `src/components/`:

```tsx
// src/components/Button.tsx
import { cn } from "@/lib/utils";

export function Button({ children, className }: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button className={cn("px-4 py-2 bg-blue-500 text-white rounded", className)}>
      {children}
    </button>
  );
}
```

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.x | React framework with App Router |
| Bun | Latest | JavaScript runtime & package manager |
| React | 19.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first CSS |

## License

MIT
