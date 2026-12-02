
import { useRef, useEffect } from 'react';

import {
  Code2,
  Layers,
  Terminal,
  Cpu,
  Compass,
} from 'lucide-react';

import MechanicalGears from '../components/MechanicalGears';
import DrumWatermark from '../components/DrumWatermark';

import { skillCategories } from '../data/skills';

import { createSkillsAnimations } from '../animations/skillsAnimations';

import '../styles/Skills.css';


const categoryIcons = [
  Code2,
  Layers,
  Terminal,
  Cpu,
  Compass,
];


function Skills() {

  const skillsRef = useRef<HTMLElement>(null);


  // Initialize GSAP animations
  useEffect(() => {

    if (!skillsRef.current) return;

    const cleanup = createSkillsAnimations(
      skillsRef.current
    );

    return cleanup;

  }, []);


  return (
    <section
      ref={skillsRef}
      id="skills"
      className="skills-page"
    >

      {/* Cultural background */}
      <DrumWatermark />


      <div className="skills-container">

        {/* Chapter heading */}
        <header className="skills-heading">

          <p className="chapter-label">
            CHAPTER 02 — MASTERY
          </p>

          <h2 className="skills-title">
            Technical Skills
          </h2>

        </header>


        {/* Animated mechanical gears */}
        <div className="skills-mechanism">
          <MechanicalGears />
        </div>


        {/* Section introduction */}
        <div className="skills-introduction">

          <h3>The tools of my craft.</h3>

          <p>
            Exploring the principles, technologies,
            and disciplines that transform ideas
            into reliable engineering solutions.
          </p>

        </div>


        {/* Technical skill categories */}
        <div className="skills-grid">

          {skillCategories.map((category, index) => {

            const CategoryIcon =
              categoryIcons[index] ?? Code2;

            return (
              <article
                key={category.id}
                className={`skill-card ${
                  category.id === 5
                    ? 'skill-card-development'
                    : ''
                }`}
              >

                {/* Category number */}
                <div className="skill-card-header">

                  <span className="skill-number">
                    DISCIPLINE /{' '}
                    {String(category.id).padStart(2, '0')}
                  </span>

                  <CategoryIcon
                    size={26}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>


                {/* Category information */}
                <h3 className="skill-category-title">
                  {category.title}
                </h3>

                <p className="skill-category-subtitle">
                  {category.subtitle}
                </p>


                {/* Individual skills */}
                <ul className="skill-list">

                  {category.skills.map((skill) => (

                    <li
                      key={skill.name}
                      className="skill-item"
                    >

                      <span className="skill-dot" />

                      <div className="skill-information">

                        <h4 className="skill-name">
                          {skill.name}
                        </h4>

                        <p className="skill-description">
                          {skill.description}
                        </p>

                      </div>

                    </li>

                  ))}

                </ul>

              </article>
            );
          })}

        </div>


        {/* Chapter footer */}
        <footer className="skills-footer">

          <span className="chapter-line" />

          <p>
            Mastery is not a destination,
            but a discipline.
          </p>

          <span className="chapter-line" />

        </footer>

      </div>

    </section>
  );
}

export default Skills;
