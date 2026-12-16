export interface ExternalLink {
  label: string;
  href: string;
}

export interface WorkItem {
  title: string;
  summary: string;
  role?: string;
  stack: string[];
  /** Omitted for private work. */
  href?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  pronouns?: string;
  headline: string;
  location?: string;
  availability?: string;
  intro: string;
  about: string[];
  hobbies: string;
  experienceSummary: string;
  focusAreas: string[];
  stack: string[];
  highlights: string[];
  work: WorkItem[];
  links: ExternalLink[];
  email?: string;
  resumeUrl?: string;
  siteUrl: string;
  metaDescription: string;
}
