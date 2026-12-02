
import { useEffect, useRef, useState } from 'react';

import {
  Download,
  FileText,
  MapPin,
  LayoutGrid,
  GraduationCap,
  Briefcase,
  BookOpen,
} from 'lucide-react';

import CaptainsLog from '../components/CaptainsLog';
import DrumWatermark from '../components/DrumWatermark';
import TimelineEntry from '../components/TimelineEntry';

import {
  resumeProfile,
  resumeCategories,
  resumeEntries,
} from '../data/resume';

import type { ResumeCategory } from '../data/resume';

import { createResumeAnimations } from '../animations/resumeAnimations';

import '../styles/Resume.css';

const filterIcons = {
  all: LayoutGrid,
  education: GraduationCap,
  experience: Briefcase,
  development: BookOpen,
};

function Resume() {
  const resumeRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] =
    useState<ResumeCategory>('all');

  const filteredEntries = resumeEntries.filter(
    (entry) =>
      activeCategory === 'all' ||
      entry.category === activeCategory
  );

  useEffect(() => {
    if (!resumeRef.current) return;

    return createResumeAnimations(resumeRef.current);
  }, []);

  return (
    <section
      ref={resumeRef}
      id="resume"
      className="resume-page"
    >

      <DrumWatermark />

      <div className="resume-container">

        {/* Chapter heading */}

        <header className="resume-heading">

          <p className="chapter-label">
            CHAPTER 04 — JOURNEY
          </p>

          <h2 className="resume-title">
            Resume
          </h2>

        </header>

        {/* Animated captain's logbook */}

        <div className="resume-logbook">
          <CaptainsLog />
        </div>

        {/* Chapter introduction */}

        <div className="resume-introduction">

          <h3>
            Every voyage leaves a record.
          </h3>

          <p>
            A journey shaped by discipline, education,
            service, and the relentless pursuit of
            knowledge.
          </p>

        </div>

        {/* Professional profile */}

        <div className="resume-profile">

          <div className="resume-profile-information">

            <p className="resume-eyebrow">
              THE CAPTAIN
            </p>

            <h3 className="resume-profile-name">
              {resumeProfile.name}
            </h3>

            <p className="resume-profile-title">
              {resumeProfile.title}
            </p>

            <div className="resume-profile-location">
              <MapPin size={15} aria-hidden="true" />
              <span>{resumeProfile.location}</span>
            </div>

          </div>

          <div className="resume-download">

            <FileText
              className="resume-document-icon"
              size={36}
              strokeWidth={1.2}
              aria-hidden="true"
            />

            <a
              className="resume-download-button"
              href={resumeProfile.resumeUrl}
              download="Shalom_Olukunle.pdf"
            >
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>

            <p>PDF DOCUMENT</p>

          </div>

        </div>

        {/* Professional timeline */}

        <div className="resume-journey">

          <div className="resume-journey-heading">

            <p className="resume-eyebrow">
              THE VOYAGE SO FAR
            </p>

            <h3>
              Professional Journey
            </h3>

            <p>
              Education, professional experience,
              military service, and continuous development.
            </p>

          </div>

          {/* Interactive category filters */}

          <div
            className="resume-filters"
            role="group"
            aria-label="Filter professional experience"
          >

            {resumeCategories.map((category) => {
              const FilterIcon = filterIcons[category.id];

              return (
                <button
                  key={category.id}
                  type="button"
                  className={`resume-filter ${
                    activeCategory === category.id
                      ? 'resume-filter-active'
                      : ''
                  }`}
                  aria-pressed={
                    activeCategory === category.id
                  }
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                >

                  <FilterIcon
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <span>{category.label}</span>

                </button>
              );
            })}

          </div>

          <p
            className="resume-results"
            aria-live="polite"
          >
            {filteredEntries.length}{' '}
            {filteredEntries.length === 1
              ? 'entry'
              : 'entries'}
          </p>

          {/* Timeline entries */}

          <div
            key={activeCategory}
            className="resume-timeline"
          >

            {filteredEntries.map((entry) => (
              <TimelineEntry
                key={entry.id}
                entry={entry}
              />
            ))}

          </div>

        </div>

        {/* Chapter footer */}

        <footer className="resume-footer">

          <span className="chapter-line" />

          <p>
            The journey continues, and so does
            the pursuit of excellence.
          </p>

          <span className="chapter-line" />

        </footer>

      </div>

    </section>
  );
}

export default Resume;
