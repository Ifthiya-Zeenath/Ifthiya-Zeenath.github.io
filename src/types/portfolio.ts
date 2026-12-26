export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface Profile {
  name: string;
  role: string;
  degree: string;
  university: string;
  location: string;
  email: string;
  summary: string;
  availability: string;
  resumeUrl?: string;
  socialLinks: SocialLink[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectVisualKey =
  | 'ridesync'
  | 'billing-agent'
  | 'lions-club'
  | 'zeenath-jewellers';

export interface Project {
  id: string;
  number?: string;
  title: string;
  year?: string;
  status?: string;
  summary: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  role?: string;
  technologies: string[];
  links: ProjectLink[];
  featured?: boolean;
  visualKey?: ProjectVisualKey;
  image?: {
    src: string;
    alt: string;
  };
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  details?: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
}
