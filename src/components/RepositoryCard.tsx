
import {
  FolderGit2,
  ArrowUpRight,
  Star,
  GitFork,
  Clock,
  ExternalLink,
} from 'lucide-react';

import { githubConfig } from '../data/github';

import type {
  GitHubRepository,
} from '../data/github';

interface RepositoryCardProps {
  repository: GitHubRepository;
}

const languageColors: Record<string, string> = {
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Rust: '#dea584',
  Go: '#00add8',
};

export default function RepositoryCard({
  repository,
}: RepositoryCardProps) {

  const featured =
    githubConfig.featuredRepositories.includes(
      repository.name
    );

  const updatedDate = new Intl.DateTimeFormat(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  ).format(new Date(repository.updated_at));

  return (

    <article
      className={`repository-card ${
        featured ? 'repository-featured' : ''
      }`}
    >

      <div className="repository-header">

        <FolderGit2
          size={30}
          strokeWidth={1.4}
          aria-hidden="true"
        />

        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repository-external-link"
          aria-label={`Open ${repository.name} on GitHub`}
        >
          <ArrowUpRight size={22} />
        </a>

      </div>

      <div className="repository-labels">

        {featured && (
          <span className="repository-featured-label">
            FEATURED PROJECT
          </span>
        )}

        {repository.archived && (
          <span className="repository-status">
            Archived
          </span>
        )}

        {repository.fork && (
          <span className="repository-status">
            Fork
          </span>
        )}

      </div>

      <h3 className="repository-name">

        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {repository.name}
        </a>

      </h3>

      <p className="repository-description">

        {repository.description ||
          'Explore the source code and project documentation on GitHub.'}

      </p>

      {repository.topics.length > 0 && (

        <div className="repository-topics">

          {repository.topics
            .slice(0, 6)
            .map((topic) => (

              <span
                key={topic}
                className="repository-topic"
              >
                {topic}
              </span>

            ))}

        </div>

      )}

      <div className="repository-metadata">

        {repository.language && (

          <span className="repository-language">

            <span
              className="repository-language-dot"
              style={{
                backgroundColor:
                  languageColors[repository.language] ??
                  '#ffcc00',
              }}
            />

            {repository.language}

          </span>

        )}

        <span className="repository-statistic">

          <Star size={15} />

          {repository.stargazers_count}

        </span>

        <span className="repository-statistic">

          <GitFork size={15} />

          {repository.forks_count}

        </span>

      </div>

      <div className="repository-footer">

        <span className="repository-updated">

          <Clock size={13} />

          Updated {updatedDate}

        </span>

        {repository.homepage &&
          /^https?:\/\//i.test(repository.homepage) && (

          <a
            href={repository.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="repository-demo"
          >

            Live Demo

            <ExternalLink size={13} />

          </a>

        )}

      </div>

    </article>
  );
}
