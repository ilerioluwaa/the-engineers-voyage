
export type DiagramType =
  | 'system'
  | 'uml'
  | 'flowchart';

export interface ArchitectureExample {
  id: DiagramType;
  title: string;
  subtitle: string;
  description: string;
  project: string;
  technologies: string[];
  concepts: string[];
}

export interface DesignPrinciple {
  id: number;
  title: string;
  description: string;
}


// ========================================
// ARCHITECTURE DIAGRAMS
// ========================================

export const architectureExamples: ArchitectureExample[] = [
  {
    id: 'system',

    title: 'System Architecture',

    subtitle: 'Understanding the bigger picture',

    description:
      'A proposed layered architecture for a banking management system, demonstrating how the presentation, application, business logic, and data access layers work together.',

    project: 'Banking Management System',

    technologies: [
      'C++',
      'SQL',
    ],

    concepts: [
      'Layered Architecture',
      'Separation of Concerns',
      'Modularity',
      'Data Persistence',
      'Component Communication',
    ],
  },

  {
    id: 'uml',

    title: 'UML Class Diagram',

    subtitle: 'Designing relationships between objects',

    description:
      'An illustrative object-oriented design for a banking management system, demonstrating class relationships, inheritance, encapsulation, attributes, and methods.',

    project: 'Banking Management System',

    technologies: [
      'C++',
      'UML',
    ],

    concepts: [
      'Object-Oriented Programming',
      'Inheritance',
      'Encapsulation',
      'Polymorphism',
      'Class Relationships',
    ],
  },

  {
    id: 'flowchart',

    title: 'Program Flowchart',

    subtitle: 'Visualizing computational decisions',

    description:
      'A proposed withdrawal transaction workflow illustrating input validation, decision-making, balance verification, transaction processing, and error handling.',

    project: 'Banking Management System',

    technologies: [
      'C++',
      'Algorithm Design',
    ],

    concepts: [
      'Control Flow',
      'Conditional Logic',
      'Input Validation',
      'Error Handling',
      'Algorithmic Thinking',
    ],
  },
];


// ========================================
// ENGINEERING DESIGN PRINCIPLES
// ========================================

export const designPrinciples: DesignPrinciple[] = [
  {
    id: 1,

    title: 'Modularity',

    description:
      'Dividing complex systems into smaller, independent components that are easier to develop, test, and maintain.',
  },

  {
    id: 2,

    title: 'Scalability',

    description:
      'Designing systems capable of accommodating increasing workloads and expanding requirements.',
  },

  {
    id: 3,

    title: 'Maintainability',

    description:
      'Creating structured and understandable software that can be modified, extended, and improved over time.',
  },

  {
    id: 4,

    title: 'Separation of Concerns',

    description:
      'Organizing software into distinct responsibilities to reduce complexity and improve system structure.',
  },

  {
    id: 5,

    title: 'Security by Design',

    description:
      'Incorporating security considerations throughout the software development lifecycle rather than treating them as an afterthought.',
  },

  {
    id: 6,

    title: 'Reliability',

    description:
      'Designing systems to perform consistently, handle unexpected conditions, and recover gracefully from failures.',
  },
];

export default architectureExamples;
