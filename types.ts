
export type Language = 'EN' | 'FR';

export interface Experience {
  date: string;
  role: string;
  company: string;
  tasks: string[];
}

export interface Project {
  title: string;
  description: string;
  role: string;
  image: string;
  tech: string[];
  tasks: string[];
}

export interface Translation {
  common: {
    downloadCV: string;
  };
  intro: {
    name: string;
    role: string;
    scroll: string;
  };
  overview: {
    title: string;
    roles: string[];
  };
  projects: {
    title: string;
    items: Project[];
  };
  experience: {
    title: string;
    items: Experience[];
  };
  competencies: {
    title: string;
    categories: {
      name: string;
      skills: string[];
    }[];
  };
}
