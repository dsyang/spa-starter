---
description: Next.js 15 + Bun + React 19 starter template with AI-ready configuration
globs: "*.ts, *.tsx, *.html, *.css, *.js, *.jsx, package.json"
alwaysApply: false
---

# Next.js + Bun Starter Template

A modern web application starter template featuring Next.js 15, Bun runtime, React 19, TypeScript, and Tailwind CSS v4.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (backend)
│   │   ├── hello/         # GET/POST /api/hello
│   │   └── users/[id]/    # CRUD /api/users/:id
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
└── lib/                   # Shared utilities
    └── utils.ts           # cn() helper for classnames
```

## Commands

Use Bun instead of npm/yarn/pnpm:

```sh
bun install           # Install dependencies
bun run dev           # Start development server with Turbopack
bun run build         # Build for production
bun run start         # Start production server
bun run lint          # Run ESLint
bun run export        # Build static export for GitHub Pages
```

## Key Conventions

### API Routes (Backend)

API routes use Next.js Route Handlers in `src/app/api/`:

```ts
// src/app/api/example/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ received: body });
}
```

Dynamic routes use folder naming convention:

```ts
// src/app/api/users/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json({ id });
}
```

### Frontend Components

- Use React 19 with Server Components by default
- Add `"use client"` directive for client-side interactivity
- Use `cn()` utility from `@/lib/utils` for conditional classnames

```tsx
"use client";

import { cn } from "@/lib/utils";

export function Button({ active }: { active: boolean }) {
  return (
    <button className={cn("px-4 py-2", active && "bg-blue-500")}>
      Click me
    </button>
  );
}
```

### Path Aliases

Use `@/` to import from `src/`:

```ts
import { cn } from "@/lib/utils";
import { SomeComponent } from "@/components/SomeComponent";
```

### Environment Variables

- Bun automatically loads `.env` files (no dotenv needed)
- Use `NEXT_PUBLIC_` prefix for client-side variables
- Create `.env.local` for local development secrets

## Deployment Options

### GitHub Pages (Static Export)

1. Set `output: "export"` in `next.config.ts`
2. Run `bun run export`
3. Deploy `out/` directory
4. See `.github/workflows/deploy-pages.yml`

Note: GitHub Pages only supports static sites. API routes won't work.

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Auto-detects Next.js configuration
4. See `.github/workflows/deploy-vercel.yml` for CI/CD

## AI Agent Skills

This project follows React best practices from Vercel Engineering:

### Priority Rules to Follow

1. **Eliminating Waterfalls** (CRITICAL)
   - Use `Promise.all()` for independent async operations
   - Move `await` into branches where actually needed
   - Use Suspense boundaries for streaming

2. **Bundle Size Optimization** (CRITICAL)
   - Import directly, avoid barrel file re-exports
   - Use `next/dynamic` for heavy components
   - Defer third-party scripts after hydration

3. **Server-Side Performance** (HIGH)
   - Use `React.cache()` for request deduplication
   - Minimize data passed to client components
   - Restructure to parallelize server fetches

4. **Re-render Optimization** (MEDIUM)
   - Use primitive dependencies in effects
   - Use functional `setState` for stable callbacks
   - Extract expensive work into memoized components

### Code Quality Guidelines

- Keep components focused and single-purpose
- Prefer Server Components when possible
- Use TypeScript strict mode
- Follow the existing project patterns

## Testing

```ts
// src/example.test.ts
import { test, expect } from "bun:test";

test("example test", () => {
  expect(1 + 1).toBe(2);
});
```

Run tests with: `bun test`
