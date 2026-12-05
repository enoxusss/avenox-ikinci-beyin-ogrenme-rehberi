export type VerificationStatus = 'verified' | 'opinion' | 'unverified' | 'outdated';

export type OperatingSystem = 'windows' | 'macos' | 'linux';

export type AgentPlatform = 'codex' | 'antigravity' | 'claude';

export type ActiveView = 'lesson' | 'setup' | 'paths' | 'map' | 'glossary' | 'notes' | 'sources';

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases?: string[];
  category: 'Mimari' | 'Depolama' | 'Ajan & Protokol' | 'Güvenlik & Sistem' | 'Yapay Zeka';
  plainTurkish: string;
  analogy: string;
  technicalRole: string;
  relatedModuleId?: string;
  relatedLessonId?: string;
}

export interface SourceRef {
  id: string;
  title: string;
  url: string;
  type: 'youtube' | 'github' | 'official-docs';
  dateNote?: string;
  summary: string;
  status: VerificationStatus;
}

export interface VideoEntry {
  id: string;
  youtubeId: string;
  url: string;
  title: string;
  era: string;
  relevanceStatus: 'current' | 'partially-outdated' | 'foundational' | 'optional';
  relevanceLabel: string;
  summary: string;
  keyTopics: string[];
  stillValid: string[];
  outdatedOrChanged: string[];
  timestampsNote: string;
  relatedModuleId: string;
  relatedLessonId?: string;
}

export type InteractiveWidgetId =
  | 'architecture-diagram'
  | 'folder-explorer'
  | 'codex-simulator'
  | 'tool-decision-helper'
  | 'setup-walkthrough'
  | 'hook-pipeline'
  | 'bridge-gate-sim'
  | 'veri-cek-sim'
  | 'learning-pipeline'
  | 'session-undo-sim'
  | 'context-compare'
  | 'token-budget'
  | 'encoded-command'
  | 'hook-timeline'
  | 'release-timeline'
  | 'install-lab'
  | 'troubleshoot-sim';

export interface TableData {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface CalloutData {
  variant: 'info' | 'warning' | 'danger' | 'success' | 'quote' | 'tip';
  title: string;
  body: string;
  verification?: VerificationStatus;
}

export interface CodeBlockData {
  language: string;
  filename?: string;
  code: string;
  explanation?: string;
}

export interface DeepDiveData {
  title: string;
  subtitle?: string;
  paragraphs: string[];
  code?: CodeBlockData;
}

export interface ContentBlock {
  type:
    | 'heading'
    | 'paragraph'
    | 'list'
    | 'callout'
    | 'code'
    | 'table'
    | 'deep-dive'
    | 'widget'
    | 'myth-card';
  level?: 2 | 3;
  text?: string;
  items?: { label?: string; text: string }[];
  ordered?: boolean;
  // Nested or flat callout
  callout?: CalloutData;
  variant?: CalloutData['variant'];
  title?: string;
  body?: string;
  verification?: VerificationStatus;
  // Code
  code?: CodeBlockData;
  // Nested or flat table
  table?: TableData;
  headers?: string[];
  rows?: string[][];
  caption?: string;
  // Nested or flat deep-dive
  deepDive?: DeepDiveData;
  subtitle?: string;
  paragraphs?: string[];
  // Widget & myth
  widgetId?: InteractiveWidgetId;
  myth?: {
    claim: string;
    verdict: 'Yanlış' | 'Kısmen Doğru' | 'Bağlama Bağlı' | 'Doğru';
    reality: string;
    technicalReason: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  sourceIds?: string[];
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  difficulty: 'Başlangıç' | 'Orta' | 'İleri' | 'Uygulamalı';
  verificationSummary: VerificationStatus;
  keyTakeaways: string[];
  blocks: ContentBlock[];
}

export interface Module {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface KnowledgeNode {
  id: string;
  label: string;
  category: 'core' | 'storage' | 'tool' | 'agent' | 'safety';
  x: number;
  y: number;
  shortDesc: string;
  deepDesc: string;
  relatedModuleId: string;
  relatedLessonId: string;
  connections: string[];
}

export interface PersonalNote {
  id: string;
  moduleId: string; // 'global' or module.id
  title: string;
  content: string;
  updatedAt: string;
  tags?: string[];
  pinned?: boolean;
  templateId?: string;
}

export interface NoteDraft {
  moduleId: string;
  title: string;
  content: string;
  tags: string[];
}
