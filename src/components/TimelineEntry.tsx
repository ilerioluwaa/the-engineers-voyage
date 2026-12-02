
import {
  Briefcase,
  GraduationCap,
  BookOpen,
  MapPin,
  CalendarDays,
} from 'lucide-react';

import type { ResumeEntry } from '../data/resume';

interface TimelineEntryProps {
  entry: ResumeEntry;
}

const categoryIcons = {
  experience: Briefcase,
  education: GraduationCap,
  development: BookOpen,
};

function TimelineEntry({ entry }: TimelineEntryProps) {
  const EntryIcon = categoryIcons[entry.category];

  return (
    <article className="timeline-entry">

      <div className="timeline-marker">
        <EntryIcon
          size={19}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <div className="timeline-card">

        <div className="timeline-card-header">

          <span className="timeline-category">
            {entry.category}
          </span>

          <div className="timeline-period">
            <CalendarDays size={14} aria-hidden="true" />
            <span>{entry.period}</span>
          </div>

        </div>

        <h3 className="timeline-title">
          {entry.title}
        </h3>

        <h4 className="timeline-organization">
          {entry.organization}
        </h4>

        <div className="timeline-location">
          <MapPin size={14} aria-hidden="true" />
          <span>{entry.location}</span>
        </div>

        <p className="timeline-description">
          {entry.description}
        </p>

        <ul className="timeline-responsibilities">

          {entry.responsibilities.map((responsibility) => (
            <li key={responsibility}>
              <span className="timeline-bullet" />
              <span>{responsibility}</span>
            </li>
          ))}

        </ul>

        <div className="timeline-technologies">

          {entry.technologies.map((technology) => (
            <span
              key={technology}
              className="timeline-tag"
            >
              {technology}
            </span>
          ))}

        </div>

      </div>

    </article>
  );
}

export default TimelineEntry;
