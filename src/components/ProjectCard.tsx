
import {
  ArrowUpRight,
  GitBranch,
  Landmark,
  ChartNoAxesCombined,
  Code2,
  CheckCircle2,
} from 'lucide-react';

import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const ProjectIcon =
    project.id === 1
      ? Landmark
      : project.id === 2
        ? ChartNoAxesCombined
        : Code2;

  return (
    <article className="project-card">

      {/* Project number and status */}
      <div className="project-card-header">
        <span className="project-number">
          PROJECT / {String(project.id).padStart(2, '0')}
        </span>

        <span
          className={`project-status status-${project.status
            .toLowerCase()
            .replace(/\s+/g, '-')}`}
        >
          <span className="status-dot" />
          {project.status}
        </span>
      </div>

      {/* Project icon */}
      <div className="project-icon">
        <ProjectIcon size={42} strokeWidth={1.5} />
      </div>

      {/* Project information */}
      <div className="project-information">
        <p className="project-category">
          {project.category}
        </p>

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-description">
          {project.description}
        </p>
      </div>

      {/* Technologies */}
      <div className="project-technologies">
        <h4>Technology Stack</h4>

        <div className="technology-tags">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="technology-tag"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Project features */}
      <div className="project-features">
        <h4>
          {project.status === 'Completed'
            ? 'Key Features'
            : 'Planned Features'}
        </h4>

        <ul>
          {project.features.map((feature) => (
            <li key={feature}>
              <CheckCircle2
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Project links */}
      <div className="project-links">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            <GitBranch size={17} />
            Source Code
            <ArrowUpRight size={14} />
          </a>
        )}

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            Live Demo
            <ArrowUpRight size={14} />
          </a>
        )}

        {!project.githubUrl && !project.demoUrl && (
          <span className="project-coming-soon">
            Repository and demonstration coming soon.
          </span>
        )}
      </div>

    </article>
  );
}

export default ProjectCard;
