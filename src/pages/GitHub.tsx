
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  Search,
  RefreshCw,
  ArrowUpRight,
  AlertCircle,
  FolderGit2,
  LoaderCircle,
} from 'lucide-react';

import NauticalAnchor from '../components/NauticalAnchor';
import DrumWatermark from '../components/DrumWatermark';
import GitHubProfile from '../components/GitHubProfile';
import RepositoryCard from '../components/RepositoryCard';

import useGitHub from '../hooks/useGitHub';

import { githubConfig } from '../data/github';

import type {
  RepositorySort,
} from '../data/github';

import {
  createGitHubAnimations,
} from '../animations/githubAnimations';

import '../styles/GitHub.css';

export default function GitHub() {

  const githubRef = useRef<HTMLElement>(null);

  const {
    user,
    repositories,
    loading,
    error,
    refresh,
  } = useGitHub();

  const [search, setSearch] =
    useState('');

  const [language, setLanguage] =
    useState('all');

  const [sort, setSort] =
    useState<RepositorySort>('updated');

  useEffect(() => {

    if (!githubRef.current) return;

    return createGitHubAnimations(
      githubRef.current
    );

  }, []);

  const languages = useMemo(() => {

    return Array.from(
      new Set(
        repositories
          .map((repository) => repository.language)
          .filter(
            (value): value is string =>
              value !== null
          )
      )
    ).sort();

  }, [repositories]);

  const filteredRepositories = useMemo(() => {

    const query = search.trim().toLowerCase();

    const results = repositories.filter(
      (repository) => {

        const matchesSearch =
          repository.name
            .toLowerCase()
            .includes(query) ||

          (repository.description ?? '')
            .toLowerCase()
            .includes(query) ||

          repository.topics.some(
            (topic) =>
              topic.toLowerCase().includes(query)
          );

        const matchesLanguage =
          language === 'all' ||
          repository.language === language;

        return matchesSearch && matchesLanguage;
      }
    );

    return results.sort((a, b) => {

      if (sort === 'stars') {
        return (
          b.stargazers_count -
          a.stargazers_count
        );
      }

      if (sort === 'name') {
        return a.name.localeCompare(b.name);
      }

      return (
        new Date(b.updated_at).getTime() -
        new Date(a.updated_at).getTime()
      );

    });

  }, [repositories, search, language, sort]);

  return (

    <section
      ref={githubRef}
      id="github"
      className="github-page"
    >

      <DrumWatermark />

      <div className="github-container">

        <header className="github-heading">

          <p className="chapter-label">
            CHAPTER 05 — FOUNDATION
          </p>

          <h2 className="github-title">
            GitHub
          </h2>

        </header>

        <div className="github-anchor-container">

          <NauticalAnchor />

        </div>

        <div className="github-introduction">

          <h3>
            Every vessel needs an anchor.
          </h3>

          <p>
            A foundation built through code,
            curiosity, consistency, and continuous
            improvement.
          </p>

        </div>

        <div className="github-content">

          {loading && (

            <div
              className="github-loading"
              role="status"
            >

              <LoaderCircle
                className="github-spinner"
                size={35}
              />

              <h3>Retrieving repositories</h3>

              <p>
                Connecting to the GitHub API...
              </p>

            </div>

          )}

          {!loading && error && (

            <div
              className="github-error"
              role="alert"
            >

              <AlertCircle size={35} />

              <h3>
                Unable to retrieve GitHub data
              </h3>

              <p>{error}</p>

              <button
                className="github-action-button"
                onClick={refresh}
                type="button"
              >

                <RefreshCw size={16} />

                Try Again

              </button>

              <a
                href={githubConfig.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="github-fallback-link"
              >

                Visit GitHub Directly

                <ArrowUpRight size={15} />

              </a>

            </div>

          )}

          {!loading && !error && user && (

            <>

              <GitHubProfile user={user} />

              <div className="github-repositories">

                <div className="github-repositories-heading">

                  <div>

                    <p className="github-eyebrow">
                      THE ENGINEERING FOUNDATION
                    </p>

                    <h3>
                      Engineering Repositories
                    </h3>

                    <p>
                      Explore my public projects,
                      experiments, and source code.
                    </p>

                  </div>

                  <button
                    type="button"
                    className="github-refresh-button"
                    onClick={refresh}
                    aria-label="Refresh GitHub repositories"
                  >

                    <RefreshCw size={17} />

                    Refresh

                  </button>

                </div>

                <div className="github-controls">

                  <label className="github-search">

                    <Search size={19} />

                    <input
                      type="search"
                      placeholder="Search repositories..."
                      aria-label="Search repositories"
                      value={search}
                      onChange={(event) =>
                        setSearch(event.target.value)
                      }
                    />

                  </label>

                  <select
                    className="github-select"
                    aria-label="Filter by language"
                    value={language}
                    onChange={(event) =>
                      setLanguage(event.target.value)
                    }
                  >

                    <option value="all">
                      All Languages
                    </option>

                    {languages.map((item) => (

                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>

                    ))}

                  </select>

                  <select
                    className="github-select"
                    aria-label="Sort repositories"
                    value={sort}
                    onChange={(event) =>
                      setSort(
                        event.target.value as RepositorySort
                      )
                    }
                  >

                    <option value="updated">
                      Recently Updated
                    </option>

                    <option value="stars">
                      Most Starred
                    </option>

                    <option value="name">
                      Alphabetical
                    </option>

                  </select>

                </div>

                <p
                  className="github-results"
                  aria-live="polite"
                >

                  Showing {filteredRepositories.length}
                  {' '}of {repositories.length}
                  {' '}repositories

                </p>

                {filteredRepositories.length > 0 ? (

                  <div className="repository-grid">

                    {filteredRepositories.map(
                      (repository) => (

                        <RepositoryCard
                          key={repository.id}
                          repository={repository}
                        />

                      )
                    )}

                  </div>

                ) : (

                  <div className="github-empty">

                    <FolderGit2 size={40} />

                    <h3>
                      No repositories found
                    </h3>

                    <p>
                      {repositories.length === 0
                        ? 'No public repositories are currently available.'
                        : 'Try another search or language filter.'}
                    </p>

                    {repositories.length > 0 && (

                      <button
                        className="github-action-button"
                        type="button"
                        onClick={() => {
                          setSearch('');
                          setLanguage('all');
                        }}
                      >
                        Clear Filters
                      </button>

                    )}

                  </div>

                )}

              </div>

            </>

          )}

        </div>

        <footer className="github-footer">

          <span className="chapter-line" />

          <p>
            Great things are built one commit
            at a time.
          </p>

          <span className="chapter-line" />

        </footer>

      </div>

    </section>
  );
}
