
import {
  ArrowUpRight,
  MapPin,
  Users,
  FolderGit2,
  UserPlus,
} from 'lucide-react';

import { githubConfig } from '../data/github';

import type { GitHubUser } from '../data/github';

interface GitHubProfileProps {
  user: GitHubUser;
}

export default function GitHubProfile({
  user,
}: GitHubProfileProps) {

  return (

    <article className="github-profile">

      <div className="github-profile-main">

        <img
          className="github-avatar"
          src={user.avatar_url}
          alt={`${user.login}'s GitHub avatar`}
          loading="lazy"
        />

        <div className="github-profile-information">

          <p className="github-eyebrow">
            THE ENGINEER
          </p>

          <h3 className="github-profile-name">
            {githubConfig.displayName}
          </h3>

          <p className="github-username">
            @{user.login}
          </p>

          <p className="github-professional-title">
            {githubConfig.professionalTitle}
          </p>

          {user.bio && (
            <p className="github-bio">
              {user.bio}
            </p>
          )}

          {user.location && (

            <div className="github-location">

              <MapPin
                size={15}
                aria-hidden="true"
              />

              <span>{user.location}</span>

            </div>

          )}

        </div>

      </div>

      <div className="github-statistics">

        <div className="github-stat">

          <FolderGit2 size={22} />

          <strong>{user.public_repos}</strong>

          <span>Repositories</span>

        </div>

        <div className="github-stat">

          <Users size={22} />

          <strong>{user.followers}</strong>

          <span>Followers</span>

        </div>

        <div className="github-stat">

          <UserPlus size={22} />

          <strong>{user.following}</strong>

          <span>Following</span>

        </div>

      </div>

      <a
        className="github-profile-button"
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
      >

        View GitHub Profile

        <ArrowUpRight size={17} />

      </a>

    </article>
  );
}
