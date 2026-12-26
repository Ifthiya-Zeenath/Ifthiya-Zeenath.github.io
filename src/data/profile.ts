import type { EducationEntry, NavItem, Profile } from '../types/portfolio';

export const GITHUB_URL = 'https://github.com/Ifthiya-Zeenath';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/ifthiyazeenath/';

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: GITHUB_URL, external: true },
  { label: 'LinkedIn', href: LINKEDIN_URL, external: true },
];

export const profile: Profile = {
  name: 'Ifthiya Zeenath',
  role: 'Aspiring Software Engineer',
  degree: 'BSc (Hons) Information Systems undergraduate',
  university: 'Sabaragamuwa University of Sri Lanka',
  location: 'Sri Lanka',
  email: '',
  summary:
    "I'm an Information Systems undergraduate interested in software engineering, web and mobile development, and building technology that solves real-world problems.",
  availability: 'Currently seeking software engineering internship opportunities',
  resumeUrl: undefined,
  socialLinks: [
    { id: 'github', label: 'GitHub', href: GITHUB_URL },
    { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL },
  ],
};

export const heroContent = {
  eyebrow: 'Ifthiya Zeenath · Information Systems Undergraduate',
  headlinePrefix: 'I build ',
  headlineEmphasis: 'thoughtful digital experiences',
  headlineSuffix: ' through code, curiosity, and problem-solving.',
  supportingText: profile.summary,
  primaryCtaLabel: 'Explore Projects',
  primaryCtaHref: '#projects',
  secondaryCtaLabel: 'GitHub',
  secondaryCtaHref: GITHUB_URL,
  availabilityLabel: profile.availability,
  affiliationLabel: `${profile.degree} at ${profile.university}`,
};

export const education: EducationEntry[] = [
  {
    id: 'susl-is',
    institution: 'Sabaragamuwa University of Sri Lanka',
    qualification: 'BSc (Hons) in Information Systems',
    period: '[PLACEHOLDER: Start Year – Expected Graduation]',
    details: [],
  },
];
