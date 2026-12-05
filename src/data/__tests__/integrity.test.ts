import { describe, expect, it } from 'vitest';
import { MODULES } from '../index';
import { getSetupModule } from '../module5-codex';
import { SOURCES, LESSON_SOURCE_IDS } from '../sources';
import { GLOSSARY_TERMS } from '../glossary';
import { KNOWLEDGE_NODES } from '../knowledgeMap';
import { VIDEO_ENTRIES } from '../videos';
import { LEARNING_PATHS } from '../paths';
import { RELEASES, LATEST_STABLE } from '../releases';
import { RELEASE_VERSION } from '../setupSteps';
import type { InteractiveWidgetId } from '../../types/academy';

const REGISTERED_WIDGETS: InteractiveWidgetId[] = [
  'architecture-diagram',
  'folder-explorer',
  'codex-simulator',
  'tool-decision-helper',
  'setup-walkthrough',
  'hook-pipeline',
  'bridge-gate-sim',
  'veri-cek-sim',
  'learning-pipeline',
  'session-undo-sim',
  'context-compare',
  'token-budget',
  'encoded-command',
  'hook-timeline',
  'release-timeline',
  'install-lab',
  'troubleshoot-sim',
];

const allModules = [...MODULES, getSetupModule('macos', 'claude'), getSetupModule('linux', 'antigravity')];
const lessonIds = new Set(MODULES.flatMap((m) => m.lessons.map((l) => l.id)));
const moduleIds = new Set(MODULES.map((m) => m.id));
const sourceIds = new Set(SOURCES.map((s) => s.id));

describe('curriculum data integrity', () => {
  it('has unique module ids and sequential display numbers with myths last', () => {
    expect(moduleIds.size).toBe(MODULES.length);
    MODULES.forEach((m, i) => expect(m.number).toBe(i + 1));
    expect(MODULES[MODULES.length - 1].id).toBe('module-8');
  });

  it('keeps the original module ids so saved progress still matches', () => {
    for (let i = 1; i <= 8; i++) expect(moduleIds.has(`module-${i}`)).toBe(true);
  });

  it('has globally unique lesson ids and quiz ids', () => {
    const all = MODULES.flatMap((m) => m.lessons.map((l) => l.id));
    expect(new Set(all).size).toBe(all.length);
    const quiz = MODULES.flatMap((m) => m.quiz.map((q) => q.id));
    expect(new Set(quiz).size).toBe(quiz.length);
  });

  it('uses only registered widget ids', () => {
    for (const m of allModules)
      for (const l of m.lessons)
        for (const b of l.blocks)
          if (b.type === 'widget') expect(REGISTERED_WIDGETS, `${l.id}`).toContain(b.widgetId);
  });

  it('references existing sources', () => {
    for (const m of allModules)
      for (const l of m.lessons) for (const id of l.sourceIds ?? []) expect(sourceIds.has(id), `${l.id} → ${id}`).toBe(true);
    for (const [lesson, ids] of Object.entries(LESSON_SOURCE_IDS)) {
      expect(lessonIds.has(lesson), lesson).toBe(true);
      for (const id of ids) expect(sourceIds.has(id), `${lesson} → ${id}`).toBe(true);
    }
  });

  it('has unique source ids with public HTTPS URLs', () => {
    expect(sourceIds.size).toBe(SOURCES.length);
    for (const source of SOURCES) expect(source.url, source.id).toMatch(/^https:\/\//);
  });

  it('links glossary, knowledge map and videos to existing lessons', () => {
    const glossaryIds = GLOSSARY_TERMS.map((g) => g.id);
    expect(new Set(glossaryIds).size).toBe(glossaryIds.length);
    for (const g of GLOSSARY_TERMS) {
      if (g.relatedModuleId) expect(moduleIds.has(g.relatedModuleId), g.id).toBe(true);
      if (g.relatedLessonId) expect(lessonIds.has(g.relatedLessonId), g.id).toBe(true);
    }
    for (const n of KNOWLEDGE_NODES) {
      expect(moduleIds.has(n.relatedModuleId), n.id).toBe(true);
      expect(lessonIds.has(n.relatedLessonId), n.id).toBe(true);
    }
    for (const v of VIDEO_ENTRIES) {
      expect(moduleIds.has(v.relatedModuleId), v.id).toBe(true);
      if (v.relatedLessonId) expect(lessonIds.has(v.relatedLessonId), v.id).toBe(true);
    }
  });

  it('builds learning paths from existing lessons', () => {
    for (const p of LEARNING_PATHS) {
      expect(p.lessonIds.length).toBeGreaterThan(3);
      for (const id of p.lessonIds) expect(lessonIds.has(id), `${p.id} → ${id}`).toBe(true);
    }
  });

  it('keeps every quiz answer index in range', () => {
    for (const m of MODULES)
      for (const q of m.quiz) {
        expect(q.correctIndex, q.id).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex, q.id).toBeLessThan(q.options.length);
      }
  });

  it('uses the same reference version in the installation guide and release list', () => {
    expect(RELEASE_VERSION).toBe(LATEST_STABLE);
    expect(RELEASES.find((r) => r.version === LATEST_STABLE)?.kind).toBe('stable');
  });

  it('uses only example usernames in Windows paths in lesson data', () => {
    const text = JSON.stringify(MODULES);
    const userPaths = text.matchAll(/C:(?:\/|\\\\)Users(?:\/|\\\\)([^/"\\]+)/gi);
    for (const [, username] of userPaths) {
      expect(['deniz', 'kullanici']).toContain(username.toLowerCase());
    }
  });
});
