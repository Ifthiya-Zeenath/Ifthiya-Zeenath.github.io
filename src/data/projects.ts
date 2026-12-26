import type { Project } from '../types/portfolio';

/**
 * Selected real projects built by Ifthiya Zeenath.
 * Only verified descriptions, technologies, status, and live links are included.
 * Add real screenshots via the optional `image` property when available.
 */
export const projects: Project[] = [
  {
    id: 'ridesync',
    number: '01',
    title: 'RideSync',
    summary:
      'An intelligent public transport management project focused on route management, passenger information, fare calculation and real-time data.',
    technologies: ['Flutter', 'React', 'Firebase', 'Node.js'],
    links: [],
    featured: true,
    visualKey: 'ridesync',
  },
  {
    id: 'ai-billing-payment-agent',
    number: '02',
    title: 'AI-Powered Billing & Payment Agent',
    summary:
      'An AI-assisted billing and payment application supporting bill retrieval, payment processing and transaction management.',
    technologies: [
      'Flutter',
      'Python FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Docker',
      'Google ADK',
      'Gemini',
      'PayHere',
    ],
    links: [],
    featured: true,
    visualKey: 'billing-agent',
  },
  {
    id: 'lions-club-balangoda-portal',
    number: '03',
    title: 'Lions Club Balangoda Portal',
    status: 'In Progress',
    summary:
      'A comprehensive web portal and content management system for the Lions Club of Balangoda.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite'],
    links: [],
    featured: true,
    visualKey: 'lions-club',
  },
  {
    id: 'zeenath-jewellers',
    number: '04',
    title: 'Zeenath Jewellers',
    summary:
      'A business website for a local jewellery business, providing an online brand presence and product information.',
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'Tailwind CSS'],
    links: [
      {
        label: 'Visit live website',
        href: 'https://zeenath-jewellers.web.app/',
      },
    ],
    featured: true,
    visualKey: 'zeenath-jewellers',
  },
];
