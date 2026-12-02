
export interface Skill {
  name: string;
  description: string;
}

export interface SkillCategory {
  id: number;
  title: string;
  subtitle: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    title: 'Programming Languages',
    subtitle: 'The foundation of development',
    skills: [
      {
        name: 'C++',
        description: 'Systems programming and memory management',
      },
      {
        name: 'Java',
        description: 'Object-oriented and enterprise development',
      },
      {
        name: 'TypeScript',
        description: 'Type-safe application development',
      },
      {
        name: 'JavaScript',
        description: 'Interactive web development',
      },
      {
        name: 'SQL',
        description: 'Relational databases and data management',
      },
    ],
  },

  {
    id: 2,
    title: 'Frameworks & Libraries',
    subtitle: 'Building modern applications',
    skills: [
      {
        name: 'React',
        description: 'Component-based user interfaces',
      },
      {
        name: 'Spring Boot',
        description: 'Backend services and REST APIs',
      },
      {
        name: 'GSAP',
        description: 'Interactive web animations',
      },
    ],
  },

  {
    id: 3,
    title: 'Systems & Development Tools',
    subtitle: 'The instruments of engineering',
    skills: [
      {
        name: 'Linux',
        description: 'Operating systems and command-line tools',
      },
      {
        name: 'Docker',
        description: 'Containerization and application environments',
      },
      {
        name: 'Git & GitHub',
        description: 'Version control and collaboration',
      },
      {
        name: 'Visual Studio Code',
        description: 'Software development environment',
      },
      {
        name: 'Node.js & npm',
        description: 'JavaScript runtime and package management',
      },
      {
        name: 'Vite',
        description: 'Frontend development and build tooling',
      },
    ],
  },

  {
    id: 4,
    title: 'Engineering Fundamentals',
    subtitle: 'Principles behind reliable systems',
    skills: [
      {
        name: 'Software Architecture',
        description: 'System structure and component design',
      },
      {
        name: 'Data Structures & Algorithms',
        description: 'Computational problem-solving',
      },
      {
        name: 'Object-Oriented Programming',
        description: 'Modular and reusable software design',
      },
      {
        name: 'Software Testing',
        description: 'Application reliability and validation',
      },
      {
        name: 'Database Design',
        description: 'Structured and efficient data storage',
      },
    ],
  },

  {
    id: 5,
    title: 'Areas of Development',
    subtitle: 'The next frontier of my voyage',
    skills: [
      {
        name: 'Cybersecurity Engineering',
        description: 'Secure software and systems',
      },
      {
        name: 'Low-Level Programming',
        description: 'Memory, processors and hardware interaction',
      },
      {
        name: 'Computer Engineering',
        description: 'Hardware and software integration',
      },
      {
        name: 'High-Performance Computing',
        description: 'Efficient computational systems',
      },
      {
        name: 'Embedded Systems',
        description: 'Hardware-oriented software development',
      },
    ],
  },
];

export default skillCategories;
