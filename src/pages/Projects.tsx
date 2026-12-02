
import { useRef, useEffect } from 'react';

import Lantern from '../components/Lantern';
import DrumWatermark from '../components/DrumWatermark';
import ProjectCard from '../components/ProjectCard';

import { projects } from '../data/projects';

import { createProjectAnimations } from
  '../animations/projectAnimations';

import '../styles/Projects.css';


function Projects() {

  const projectsRef = useRef<HTMLElement>(null);

  useEffect(() => {

    if (!projectsRef.current) {
      return;
    }

    const cleanup = createProjectAnimations(
      projectsRef.current
    );

    return cleanup;

  }, []);


  return (
    <section
      ref={projectsRef}
      id="projects"
      className="projects-page"
    >

      {/* Cultural background */}
      <DrumWatermark />


      {/* Main content */}
      <div className="projects-container">


        {/* Section heading */}
        <header className="projects-heading">

          <p className="chapter-label">
            CHAPTER 01 — ILLUMINATION
          </p>

          <h2 className="projects-title">
            Projects
          </h2>

        </header>


        {/* Animated lantern */}
        <div className="projects-lantern">
          <Lantern />
        </div>


        {/* Section introduction */}
        <div className="projects-introduction">

          <h3>
            Turning knowledge into practical solutions.
          </h3>

          <p>
            An exploration of software engineering,
            system design, problem-solving, and
            the pursuit of technical excellence.
          </p>

        </div>


        {/* Project collection */}
        <div className="projects-grid">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>


        {/* Chapter footer */}
        <footer className="projects-footer">

          <span className="chapter-line" />

          <p>
            Every creation begins with curiosity.
          </p>

          <span className="chapter-line" />

        </footer>

      </div>

    </section>
  );
}

export default Projects;
