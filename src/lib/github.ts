import { useEffect, useState } from "react";

export const GITHUB_USER = "vncwr";
// Same order as the pins on the GitHub profile. GitHub's public REST API does
// not expose pins, so update this list when you change them.
export const PINNED = [
  "vncwr/Cropsight",
  "vncwr/TrimFlow",
  "vncwr/ExplorerAI",
  "vncwr/backwyn",
  "hubforge-labs/Knitz",
  "vncwr/anymator",
];
const CACHE_KEY = "gh-all-repos-v3";
const CACHE_TTL = 60 * 60 * 1000;

export type Repo = {
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  html_url: string;
  homepage: string | null;
  fork: boolean;
};

let request: Promise<Repo[]> | null = null;

async function loadRepos(): Promise<Repo[]> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null");
    if (cached && Date.now() - cached.at < CACHE_TTL) return cached.data;
  } catch {
    // Ignore an unreadable cache and fetch again.
  }

  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`
  );
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const data = ((await res.json()) as Repo[]).filter(
    (repo) => !repo.fork && repo.name !== GITHUB_USER
  );

  // Pins owned by an organization (or forks) are missing from the list above.
  const missing = PINNED.filter(
    (name) => !data.some((repo) => repo.full_name === name)
  );
  const extra = await Promise.all(
    missing.map((name) =>
      fetch(`https://api.github.com/repos/${name}`)
        .then((r) => (r.ok ? (r.json() as Promise<Repo>) : null))
        .catch(() => null)
    )
  );
  data.push(...extra.filter((repo): repo is Repo => repo !== null));

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // Caching is optional.
  }
  return data;
}

export function useGithubRepos() {
  const [repos, setRepos] = useState<Repo[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    request ??= loadRepos();
    request
      .then((data) => {
        if (!cancelled) setRepos(data);
      })
      .catch(() => {
        request = null;
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return repos;
}
