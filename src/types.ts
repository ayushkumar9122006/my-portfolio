export type Accent = 'violet' | 'cyan' | 'blue' | 'magenta' | 'mint';

export type VisualKind = 'quizee' | 'omnimind' | 'deepfake' | 'graph' | 'pdfgpt';

export interface Repo {
  url: string;
  /** Private repositories are labelled as such instead of linking to a 404. */
  isPublic: boolean;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  status?: string;
  accent: Accent;
  visual: VisualKind;
  summary: string;
  problem: string;
  approach: string;
  highlight?: { value: string; text: string };
  features: { heading: string; items: string[] };
  stack: string[];
  repo: Repo;
  demo?: string;
  notes?: string[];
  gallery?: { src: string; alt: string; width: number; height: number }[];
}

export interface TimelineEntry {
  id: string;
  organisation: string;
  role?: string;
  period?: string;
  kind: 'Experience' | 'Leadership' | 'Education';
  /** Leave empty until you have real details; a placeholder is shown. */
  details: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  note: string;
  skills: string[];
}
