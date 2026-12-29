export type LanguageMode = 'both' | 'fr' | 'ar';

export type ActiveTab = 'cours' | 'glossaire' | 'schemas' | 'revision' | 'progression';

export interface BilingualText {
  fr: string;
  ar: string;
}

export interface KeyPoint {
  label: BilingualText;
  detail: BilingualText;
}

export interface CourseTable {
  caption: BilingualText;
  headers: BilingualText[];
  rows: BilingualText[][];
}

export interface MermaidSpec {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  code: string;
}

export type VisualizerId =
  | 'frequency-chart'
  | 'polybe-vigenere'
  | 'ecb-cbc-canvas'
  | 'des-sbox'
  | 'rsa-walkthrough'
  | 'hash-avalanche'
  | 'x509-inspector';

export interface CourseSection {
  id: string;
  chapterId: string;
  number: string;
  title: BilingualText;
  summary: BilingualText;
  paragraphs?: BilingualText[];
  points?: KeyPoint[];
  analogy?: {
    title: BilingualText;
    explanation: BilingualText;
  };
  formula?: {
    expression: string;
    caption: BilingualText;
    breakdown?: BilingualText[];
  };
  example?: {
    title: BilingualText;
    steps: BilingualText[];
    result?: string;
  };
  callout?: {
    tone: 'warning' | 'insight';
    title: BilingualText;
    body: BilingualText;
  };
  table?: CourseTable;
  diagram?: MermaidSpec;
  image?: {
    src: string;
    alt: string;
    caption: BilingualText;
    aspect?: '16/9' | '4/3';
  };
  visualizer?: VisualizerId;
  memorizationTip?: BilingualText;
}

export interface CourseChapter {
  id: string;
  order: number;
  code: string;
  sourcePdf: string;
  title: BilingualText;
  subtitle: BilingualText;
  estimatedMinutes: number;
  overview: BilingualText;
  sections: CourseSection[];
}

export interface GlossaryItem {
  id: string;
  chapterId: string;
  termFr: string;
  termAr: string;
  definition: BilingualText;
  analogy: BilingualText;
}

export interface SpacedCard {
  id: string;
  chapterId: string;
  chapterCode: string;
  title: BilingualText;
  coreIdea: BilingualText;
  analogy: BilingualText;
  formula?: string;
  anchorKeyword: BilingualText;
}

export interface SM2Record {
  cardId: string;
  repetition: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: number; // epoch ms
  lastReviewedAt: number;
  lastQuality: 'again' | 'good' | 'mastered';
}

export type SM2Store = Record<string, SM2Record>;
