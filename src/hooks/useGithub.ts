import { useEffect, useState } from 'react';
import { site } from '../data/site';

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface GithubData {
  publicRepos: number | null;
  recent: { name: string; url: string; language: string | null; pushedAt: string }[];
  days: ContributionDay[];
  total: number | null;
}

const CACHE_KEY = 'gh-cache-v1';
const TTL = 60 * 60 * 1000;
/** Repositories that should not be surfaced automatically. */
const HIDDEN = new Set(['DDOS-Tool', '-Parental-Monitoring-System', 'my-portfolio']);

async function getJson(url: string, signal: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

async function load(signal: AbortSignal): Promise<GithubData> {
  const { user } = site.github;
  const [profile, repos, calendar] = await Promise.allSettled([
    getJson(`https://api.github.com/users/${user}`, signal),
    getJson(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=30`, signal),
    getJson(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, signal),
  ]);
  type ApiRepo = { name: string; html_url: string; language: string | null; pushed_at: string; fork: boolean };
  return {
    publicRepos: profile.status === 'fulfilled' ? Number(profile.value.public_repos) : null,
    recent:
      repos.status === 'fulfilled'
        ? (repos.value as ApiRepo[])
            .filter((r) => !r.fork && !HIDDEN.has(r.name))
            .slice(0, 5)
            .map((r) => ({ name: r.name, url: r.html_url, language: r.language, pushedAt: r.pushed_at }))
        : [],
    days: calendar.status === 'fulfilled' ? (calendar.value.contributions ?? []) : [],
    total: calendar.status === 'fulfilled' ? (calendar.value.total?.lastYear ?? null) : null,
  };
}

/** Public, token-free endpoints. Fetched only once the section is near, then cached for an hour. */
export function useGithub(enabled: boolean) {
  const [data, setData] = useState<GithubData | null>(null);
  useEffect(() => {
    if (!enabled) return;
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null');
      if (cached && Date.now() - cached.at < TTL) {
        setData(cached.data);
        return;
      }
    } catch {
      /* storage unavailable or corrupt: fetch instead */
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    load(controller.signal).then((next) => {
      clearTimeout(timeout);
      setData(next);
      if (next.publicRepos !== null && next.days.length) {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: next }));
        } catch {
          /* ignore quota errors */
        }
      }
    });
    return () => clearTimeout(timeout);
  }, [enabled]);
  return data;
}
