"use client";

import { useEffect, useState } from "react";
import { motion } from "@/lib/gsap-motion";

const GITHUB_USER = "vncwr";
const CACHE_KEY = "gh-latest-works";
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

type Repo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  pushed_at: string;
  fork: boolean;
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return months === 1 ? "1 month ago" : `${months} months ago`;
  const years = Math.floor(months / 12);
  return years === 1 ? "1 year ago" : `${years} years ago`;
}

export default function LatestWorks() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const { at, data } = JSON.parse(cached);
        if (Date.now() - at < CACHE_TTL) {
          setRepos(data);
          return;
        }
      } catch {
        sessionStorage.removeItem(CACHE_KEY);
      }
    }

    fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=12`
    )
      .then((r) => {
        if (!r.ok) throw new Error(`GitHub API ${r.status}`);
        return r.json() as Promise<Repo[]>;
      })
      .then((all) => {
        const picked = all
          .filter((repo) => !repo.fork && repo.name !== GITHUB_USER)
          .slice(0, 5);
        if (!cancelled) {
          setRepos(picked);
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ at: Date.now(), data: picked })
          );
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) return null;

  return (
    <motion.div
      className="mt-16"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "power3.out" }}
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="mono-label flex items-center gap-3 text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground" />
        </span>
        Latest from GitHub — live
      </div>

      {repos === null ? (
        <p className="mono-label mt-6 border-t border-border pt-5 text-muted-foreground">
          Fetching latest work…
        </p>
      ) : (
        <div className="mt-6">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 gap-2 border-t border-border py-5 transition-opacity sm:grid-cols-[1fr_auto] sm:items-baseline"
            >
              <div className="min-w-0">
                <h3 className="font-display text-2xl transition-opacity duration-200 group-hover:opacity-70 sm:text-3xl">
                  {repo.name}
                </h3>
                {repo.description && (
                  <p className="mt-2 max-w-2xl truncate text-sm text-muted-foreground">
                    {repo.description}
                  </p>
                )}
              </div>
              <div className="mono-label flex items-center gap-x-2 text-muted-foreground sm:justify-end">
                {repo.language && (
                  <>
                    <span>{repo.language}</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{timeAgo(repo.pushed_at)}</span>
                <span
                  aria-hidden="true"
                  className="text-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}
