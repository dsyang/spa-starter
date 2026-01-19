import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Recommended for production
  reactStrictMode: true,

  // Enable static export for GitHub Pages deployment
  // Note: API routes are excluded in static export mode
  ...(isGitHubPages && {
    output: "export",
    // Set basePath if deploying to a subpath (e.g., /repo-name)
    // basePath: "/your-repo-name",
    images: { unoptimized: true },
  }),

  // Experimental features
  experimental: {
    // Enable React compiler when available
    // reactCompiler: true,
  },
};

export default nextConfig;
