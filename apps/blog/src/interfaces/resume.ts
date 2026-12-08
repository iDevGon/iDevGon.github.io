export interface GithubLink {
  name: string;
  url: string;
}

export interface Profile {
  headline: string;
  name: string;
  email: string;
  phone: string;
  github: GithubLink[];
}

export interface Introduction {
  title: string;
  summary: string[];
}

export interface Project {
  featured?: boolean;
  title: string;
  period: {
    start: string;
    end: string | null;
  };
  description: string;
  achievements?: string[];
}

export interface Experience {
  company: string;
  companyUrl?: string;
  position: string;
  period: {
    start: string;
    end: string | null;
  };
  description: string;
  projects: Project[];
}

export interface Education {
  school: string;
  major: string;
  period: {
    start: string;
    end: string | null;
  };
  graduated?: boolean;
}

export interface Certification {
  name: string;
  date: string;
  issuer: string;
}

export interface OpenSourceRepository {
  repository: string;
  url: string;
  contributions: { title: string; url: string }[];
}

export interface ResumeData {
  profile: Profile;
  introduction: Introduction;
  experiences: Experience[];
  skills: Record<string, string[]>;
  education: Education[];
  certifications: Certification[];
  others: OpenSourceRepository[];
}
