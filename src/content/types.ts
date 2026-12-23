export type Tone = 'deep' | 'pop' | 'ink';

export interface DiagramNode {
  id: string;
  label: string;
  detail: string;
}

export interface Decision {
  title: string;
  options: { name: string; picked?: boolean; why: string }[];
  source?: { label: string; href: string };
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  period: string;
  role: string;
  tone: Tone;
  stack: string[];
  /** Used by the filter chips on /work. */
  filters: string[];
  repo: string;
  problem: string;
  built: string;
  today: string;
  /** Columns of the architecture diagram, in the direction data moves. */
  diagram: DiagramNode[][];
  diagramSummary: string;
  decisions: Decision[];
  hard?: { title: string; body: string[]; code?: string; demo?: 'split' };
  next: string[];
  /** What Utkarsh still has to supply. Only shown while draft notes are on. */
  needs: string[];
}

export interface Job {
  company: string;
  title: string;
  dates: string;
  place: string;
  summary: string;
  points: string[];
  needs?: string;
}
