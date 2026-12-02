
export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  status: 'Planned' | 'In Development' | 'Completed';
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,

    title: 'Banking Management System',

    category: 'Software Engineering',

    description:
      'A C++ banking application designed to manage customer accounts, financial transactions, and persistent data storage.',

    technologies: [
      'C++',
      'OOP',
      'STL',
      'File Handling',
      'Git',
    ],

    features: [
      'Account creation and management',
      'Deposits and withdrawals',
      'Transaction history',
      'Balance management',
      'Persistent data storage',
    ],

    status: 'Planned',
  },

  {
    id: 2,

    title: 'Stock Market Simulator',

    category: 'Financial Systems Engineering',

    description:
      'A C++ financial simulation system designed to model stock market transactions, portfolio management, and trading operations.',

    technologies: [
      'C++',
      'STL',
      'Data Structures',
      'Algorithms',
      'Git',
    ],

    features: [
      'Simulated stock trading',
      'Portfolio management',
      'Market price simulation',
      'Order processing',
      'Profit and loss calculation',
    ],

    status: 'Planned',
  },
];
