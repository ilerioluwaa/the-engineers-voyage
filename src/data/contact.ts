
export type ContactPlatform =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'twitter';

export interface ContactLink {
  id: ContactPlatform;
  title: string;
  description: string;
  username: string;
  url: string;
  external: boolean;
}

export const contactConfig = {
  name: 'Shalom Olúkúnlé',
  professionalTitle: 'Software Engineer',
  websiteName: "The Engineer's Voyage",

  email: 'iolukunle0514@yahoo.com',

  linkedin:
    'https://www.linkedin.com/in/shalom-olukunle/',

  github:
    'https://github.com/ilerioluwaa',

  twitter:
    'https://x.com/Shalominioluwa_',

  headline:
    'Beyond the horizon lies possibility.',

  description:
    'Open to engineering opportunities, meaningful collaborations, and conversations that inspire innovation.',
};

export const contactLinks: ContactLink[] = [
  {
    id: 'email',
    title: 'Email',
    description:
      'Professional inquiries and opportunities.',
    username: contactConfig.email,
    url: `mailto:${contactConfig.email}`,
    external: false,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    description:
      'Connect with me professionally.',
    username: 'Shalom Olukunle',
    url: contactConfig.linkedin,
    external: true,
  },
  {
    id: 'github',
    title: 'GitHub',
    description:
      'Explore my projects and source code.',
    username: '@ilerioluwaa',
    url: contactConfig.github,
    external: true,
  },
  {
    id: 'twitter',
    title: 'X',
    description:
      'Ideas, technology, and perspectives.',
    username: '@Shalominioluwa_',
    url: contactConfig.twitter,
    external: true,
  },
];

export const footerNavigation = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Resume', href: '#resume' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export default contactConfig;
