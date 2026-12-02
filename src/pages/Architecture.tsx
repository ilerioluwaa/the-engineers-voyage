
import { useEffect, useRef, useState } from 'react';

import {
  Network,
  Boxes,
  Workflow,
  Blocks,
  TrendingUp,
  Wrench,
  Layers,
  ShieldCheck,
  Activity,
} from 'lucide-react';

import NauticalCompass from '../components/NauticalCompass';
import DrumWatermark from '../components/DrumWatermark';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import UMLDiagram from '../components/UMLDiagram';
import FlowchartDiagram from '../components/FlowchartDiagram';

import {
  architectureExamples,
  designPrinciples,
} from '../data/architecture';

import type { DiagramType } from '../data/architecture';

import { createArchitectureAnimations } from '../animations/architectureAnimations';

import '../styles/Architecture.css';


const diagramIcons = {
  system: Network,
  uml: Boxes,
  flowchart: Workflow,
};

const principleIcons = [
  Blocks,
  TrendingUp,
  Wrench,
  Layers,
  ShieldCheck,
  Activity,
];


function Architecture() {

  const architectureRef = useRef<HTMLElement>(null);

  const [activeDiagram, setActiveDiagram] =
    useState<DiagramType>('system');


  const selectedDiagram =
    architectureExamples.find(
      (example) => example.id === activeDiagram
    ) ?? architectureExamples[0];


  useEffect(() => {

    if (!architectureRef.current) return;

    const cleanup = createArchitectureAnimations(
      architectureRef.current
    );

    return cleanup;

  }, []);


  function renderDiagram() {

    switch (activeDiagram) {

      case 'system':
        return <ArchitectureDiagram />;

      case 'uml':
        return <UMLDiagram />;

      case 'flowchart':
        return <FlowchartDiagram />;

      default:
        return <ArchitectureDiagram />;
    }
  }


  return (
    <section
      ref={architectureRef}
      id="architecture"
      className="architecture-page"
    >

      {/* African drum background */}

      <DrumWatermark />


      <div className="architecture-container">


        {/* Chapter heading */}

        <header className="architecture-heading">

          <p className="chapter-label">
            CHAPTER 03 — DIRECTION
          </p>

          <h2 className="architecture-title">
            Software Architecture
          </h2>

        </header>


        {/* Animated nautical compass */}

        <div className="architecture-compass">

          <NauticalCompass />

        </div>


        {/* Chapter introduction */}

        <div className="architecture-introduction">

          <h3>
            Every system begins with direction.
          </h3>

          <p>
            From abstract ideas to structured, scalable,
            and reliable systems. An exploration of the
            principles that guide software design and
            engineering decisions.
          </p>

        </div>


        {/* Interactive architecture showcase */}

        <div className="architecture-showcase">


          {/* Showcase heading */}

          <div className="architecture-showcase-heading">

            <p className="architecture-eyebrow">
              ENGINEERING BLUEPRINTS
            </p>

            <h3>
              Designing Before Building
            </h3>

            <p>
              Exploring software systems through
              architectural diagrams, object-oriented
              models, and computational workflows.
            </p>

          </div>


          {/* Interactive diagram navigation */}

          <div
            className="architecture-tabs"
            role="group"
            aria-label="Architecture diagram selection"
          >

            {architectureExamples.map((example) => {

              const DiagramIcon =
                diagramIcons[example.id];

              return (
                <button
                  key={example.id}
                  type="button"
                  className={`architecture-tab ${
                    activeDiagram === example.id
                      ? 'architecture-tab-active'
                      : ''
                  }`}
                  aria-pressed={
                    activeDiagram === example.id
                  }
                  onClick={() =>
                    setActiveDiagram(example.id)
                  }
                >

                  <DiagramIcon
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <span>
                    {example.title}
                  </span>

                </button>
              );
            })}

          </div>


          {/* Selected diagram panel */}

          <article
            className="architecture-panel"
            aria-labelledby="selected-diagram-title"
          >


            <div className="architecture-panel-header">

              <div>

                <p className="architecture-project-label">
                  {selectedDiagram.project}
                </p>

                <h3 id="selected-diagram-title">
                  {selectedDiagram.title}
                </h3>

                <p className="architecture-panel-subtitle">
                  {selectedDiagram.subtitle}
                </p>

              </div>

              <span className="architecture-status">
                PROPOSED DESIGN
              </span>

            </div>


            {/* Diagram description */}

            <p className="architecture-description">
              {selectedDiagram.description}
            </p>


            {/* Dynamic diagram */}

            <div
              key={activeDiagram}
              className="architecture-visualization"
            >

              {renderDiagram()}

            </div>


            {/* Technologies */}

            <div className="architecture-metadata">

              <div className="architecture-metadata-group">

                <h4>Technologies</h4>

                <div className="architecture-tags">

                  {selectedDiagram.technologies.map(
                    (technology) => (

                      <span
                        key={technology}
                        className="architecture-tag"
                      >
                        {technology}
                      </span>

                    )
                  )}

                </div>

              </div>


              {/* Engineering concepts */}

              <div className="architecture-metadata-group">

                <h4>Engineering Concepts</h4>

                <div className="architecture-tags">

                  {selectedDiagram.concepts.map(
                    (concept) => (

                      <span
                        key={concept}
                        className="architecture-tag"
                      >
                        {concept}
                      </span>

                    )
                  )}

                </div>

              </div>

            </div>

          </article>

        </div>


        {/* Engineering design principles */}

        <div className="architecture-principles">


          <div className="principles-heading">

            <p className="architecture-eyebrow">
              FOUNDATIONS OF ENGINEERING
            </p>

            <h3>
              Engineering Design Principles
            </h3>

            <p>
              The fundamental principles behind
              dependable software systems.
            </p>

          </div>


          <div className="principles-grid">

            {designPrinciples.map(
              (principle, index) => {

                const PrincipleIcon =
                  principleIcons[index] ?? Layers;

                return (
                  <article
                    key={principle.id}
                    className="principle-card"
                  >

                    <div className="principle-card-header">

                      <span className="principle-number">

                        PRINCIPLE /{' '}

                        {String(principle.id).padStart(
                          2,
                          '0'
                        )}

                      </span>

                      <PrincipleIcon
                        size={26}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                    </div>

                    <h4>
                      {principle.title}
                    </h4>

                    <p>
                      {principle.description}
                    </p>

                  </article>
                );
              }
            )}

          </div>

        </div>


        {/* Chapter footer */}

        <footer className="architecture-footer">

          <span className="chapter-line" />

          <p>
            Before building the vessel,
            understand its design.
          </p>

          <span className="chapter-line" />

        </footer>

      </div>

    </section>
  );
}

export default Architecture;
