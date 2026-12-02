
import { useEffect, useState } from 'react';

import { githubConfig } from '../data/github';

import type {
  GitHubUser,
  GitHubRepository,
} from '../data/github';

interface GitHubData {
  user: GitHubUser;
  repositories: GitHubRepository[];
}

interface GitHubCache extends GitHubData {
  timestamp: number;
}

const CACHE_KEY =
  `engineers-voyage-github-${githubConfig.username}`;

const CACHE_DURATION = 15 * 60 * 1000;

function readCache(): GitHubCache | null {
  try {
    const stored = sessionStorage.getItem(CACHE_KEY);

    if (!stored) return null;

    const cache: GitHubCache = JSON.parse(stored);

    if (Date.now() - cache.timestamp > CACHE_DURATION) {
      return null;
    }

    return cache;
  } catch {
    return null;
  }
}

async function fetchGitHub<T>(
  url: string,
  signal: AbortSignal
): Promise<T> {
  const response = await fetch(url, {
    signal,
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });

  if (response.status === 404) {
    throw new Error('GitHub resource could not be found.');
  }

  if (
    response.status === 403 ||
    response.status === 429
  ) {
    throw new Error(
      'GitHub is temporarily limiting API requests.'
    );
  }

  if (!response.ok) {
    throw new Error(
      `GitHub request failed (${response.status}).`
    );
  }

  return response.json() as Promise<T>;
}

export default function useGitHub() {
  const [data, setData] =
    useState<GitHubData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [requestVersion, setRequestVersion] =
    useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const cached = readCache();

        if (cached) {
          setData(cached);
          setError(null);
          setLoading(false);
          return;
        }

        const baseUrl =
          `${githubConfig.apiUrl}/users/${githubConfig.username}`;

        const user = await fetchGitHub<GitHubUser>(
          baseUrl,
          controller.signal
        );

        const repositories: GitHubRepository[] = [];

        let page = 1;

        while (true) {
          const results =
            await fetchGitHub<GitHubRepository[]>(
              `${baseUrl}/repos?per_page=100&page=${page}&sort=updated&type=owner`,
              controller.signal
            );

          repositories.push(...results);

          if (results.length < 100) {
            break;
          }

          page += 1;
        }

        if (controller.signal.aborted) return;

        const result: GitHubData = {
          user,
          repositories,
        };

        setData(result);
        setError(null);

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              ...result,
              timestamp: Date.now(),
            })
          );
        } catch {
          // Continue without browser caching.
        }

      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to retrieve GitHub data.'
        );

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadGitHub();

    return () => controller.abort();

  }, [requestVersion]);

  function refresh() {
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      // Browser storage may be unavailable.
    }

    setLoading(true);
    setError(null);

    setRequestVersion(
      (previous) => previous + 1
    );
  }

  return {
    user: data?.user ?? null,
    repositories: data?.repositories ?? [],
    loading,
    error,
    refresh,
  };
}
