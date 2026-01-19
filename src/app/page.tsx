"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ApiResponse {
  message: string;
  timestamp: string;
}

export default function Home() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/hello");
      if (!response.ok) throw new Error("Failed to fetch");
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 gap-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          Next.js + Bun Starter
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md">
          A modern starter template with Next.js 15, Bun, React 19, TypeScript,
          and Tailwind CSS v4.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={fetchData}
          disabled={loading}
          className={cn(
            "px-6 py-3 rounded-lg font-medium transition-all",
            "bg-blue-600 hover:bg-blue-700 text-white",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          )}
        >
          {loading ? "Loading..." : "Fetch from API"}
        </button>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
            {error}
          </div>
        )}

        {data && (
          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-2 text-center">
            <p className="text-xl font-semibold">{data.message}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {data.timestamp}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
        <FeatureCard
          title="Next.js 15"
          description="App Router, Server Components, and Turbopack for lightning-fast development."
        />
        <FeatureCard
          title="Bun Runtime"
          description="Ultra-fast JavaScript runtime and package manager for modern development."
        />
        <FeatureCard
          title="AI-Ready"
          description="Configured with CLAUDE.md and agent skills for AI-assisted development."
        />
      </div>
    </main>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </div>
  );
}
