
export type ResumeCategory =
  | 'all'
  | 'education'
  | 'experience'
  | 'development';

export interface ResumeEntry {
  id: number;
  category: Exclude<ResumeCategory, 'all'>;
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const resumeProfile = {
  name: 'Shalom Olúkúnlé',
  title: 'Software Engineer',
  location: 'Maryland, United States',
  resumeUrl: `${import.meta.env.BASE_URL}documents/Shalom_Olukunle.pdf`,
};

export const resumeCategories: {
  id: ResumeCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'development', label: 'Development' },
];

export const resumeEntries: ResumeEntry[] = [
  {
    id: 1,
    category: 'experience',
    title: 'IT Administrator / IT Support',
    organization: 'Amiable Access Healthcare',
    period: '2022 — Present',
    location: 'Baltimore, Maryland',
    description:
      'Providing technical support and maintaining workplace technology in a healthcare environment.',
    responsibilities: [
      'Install, configure, and maintain desktop computers, workstations, printers, and peripheral equipment.',
      'Troubleshoot hardware, software, printing, and connectivity problems.',
      'Set up employee workstations and configure applications and devices.',
      'Document technical support needs and support daily IT operations.',
    ],
    technologies: [
      'Windows',
      'PC Hardware',
      'Networking',
      'IT Support',
      'Troubleshooting',
    ],
  },
  {
    id: 2,
    category: 'experience',
    title: 'Rifleman (0311)',
    organization: 'United States Marine Corps',
    period: 'March 2021 — Present',
    location: 'United States',
    description:
      'Military service grounded in discipline, accountability, teamwork, and operational readiness.',
    responsibilities: [
      'Perform infantry responsibilities in training and field environments.',
      'Maintain accountability and readiness of assigned equipment.',
      'Coordinate with team members under time-sensitive conditions.',
      'Follow established operational and safety procedures.',
    ],
    technologies: [
      'Team Coordination',
      'Operational Readiness',
      'Accountability',
      'Problem Solving',
    ],
  },
  {
    id: 3,
    category: 'education',
    title: 'Bachelor of Science in Computer Science',
    organization: 'University of Maryland Global Campus',
    period: '2026',
    location: 'Maryland, United States',
    description:
      'Academic foundation in computer science, computational problem-solving, and software engineering.',
    responsibilities: [
      'Computer science fundamentals.',
      'Object-oriented programming.',
      'Software development and system design.',
      'Computational problem-solving.',
    ],
    technologies: [
      'Computer Science',
      'Programming',
      'Software Engineering',
      'System Design',
    ],
  },
  {
    id: 4,
    category: 'development',
    title: 'Software and Systems Engineering',
    organization: 'Independent Professional Development',
    period: 'Ongoing',
    location: 'Independent Study',
    description:
      'Continuous development of practical software engineering and technical competencies.',
    responsibilities: [
      'Develop practical proficiency in C++.',
      'Study Linux and systems programming.',
      'Explore software architecture and engineering principles.',
      'Build foundational cybersecurity knowledge.',
    ],
    technologies: [
      'C++',
      'Linux',
      'Git',
      'Cybersecurity',
      'Software Architecture',
    ],
  },
];
