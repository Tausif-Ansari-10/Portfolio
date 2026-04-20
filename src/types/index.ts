export interface Skill {
  name: string;
  icon: string;
  level: number;
  years?: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: string;
  status: 'completed' | 'in-progress';
  github: string;
  live: string | null;
  image: string;
  featured: boolean;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  companyUrl: string | null;
  type: string;
  period: string;
  location: string;
  current: boolean;
  completed?: boolean;
  description: string[];
  tech: string[];
}

export interface FAQItem {
  q: string;
  a: string;
}
