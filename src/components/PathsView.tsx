import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Clock, PlayCircle } from 'lucide-react';
import { LEARNING_PATHS, LearningPath } from '../data/paths';
import { Module } from '../types/academy';
import './paths.css';

interface PathsViewProps {
  modules: Module[];
  completedLessons: string[];
  quizScores: Record<string, { score: number; total: number }>;
  location: { moduleId: string; lessonId: string };
  onNavigate: (moduleId: string, lessonId: string) => void;
}

const PATH_KEY = 'iba_active_path_v1';

function readPath(): LearningPath['id'] {
  try {
    const v = window.localStorage.getItem(PATH_KEY);
    if (v && LEARNING_PATHS.some((p) => p.id === v)) return v as LearningPath['id'];
  } catch {
    /* storage unavailable */
  }
  return 'baslangic';
}

export const PathsView: React.FC<PathsViewProps> = ({ modules, completedLessons, quizScores, location, onNavigate }) => {
  const [pathId, setPathId] = useState<LearningPath['id']>(readPath);
  const done = useMemo(() => new Set(completedLessons), [completedLessons]);

  const index = useMemo(() => {
    const map = new Map<string, { module: Module; lesson: Module['lessons'][number] }>();
    for (const m of modules) for (const l of m.lessons) map.set(l.id, { module: m, lesson: l });
    return map;
  }, [modules]);

  const choosePath = (id: LearningPath['id']) => {
    setPathId(id);
    try {
      window.localStorage.setItem(PATH_KEY, id);
    } catch {
      /* ignore */
    }
  };

  const path = LEARNING_PATHS.find((p) => p.id === pathId) ?? LEARNING_PATHS[0];
  const steps = path.lessonIds.map((id) => index.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const pathDone = steps.filter((s) => done.has(s.lesson.id)).length;
  const nextStep = steps.find((s) => !done.has(s.lesson.id));
  const remainingMin = steps.filter((s) => !done.has(s.lesson.id)).reduce((t, s) => t + s.lesson.estimatedMinutes, 0);

  const resume = index.get(location.lessonId);

  return (
    <div className="paths animate-in">
      <header className="paths-head">
        <h1>Öğrenme yolları</h1>
        <p>
          Aynı dersleri hedefine göre sıralar. İlerlemen derslerde işaretlediğin tamamlama durumundan gelir ve bu tarayıcıda saklanır.
        </p>
      </header>

      {resume && (
        <section className="paths-resume" aria-label="Kaldığın yer">
          <div>
            <span className="paths-eyebrow">Kaldığın yer</span>
            <h2>{resume.lesson.title}</h2>
            <p>
              Modül {resume.module.number} · {resume.module.shortTitle} · {resume.lesson.estimatedMinutes} dk
              {done.has(resume.lesson.id) ? ' · tamamlandı' : ''}
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate(resume.module.id, resume.lesson.id)}>
            <PlayCircle size={16} aria-hidden="true" /> Devam et
          </button>
        </section>
      )}

      <div className="paths-tabs" role="tablist" aria-label="Yol seçimi">
        {LEARNING_PATHS.map((p) => {
          const total = p.lessonIds.length;
          const n = p.lessonIds.filter((id) => done.has(id)).length;
          const active = p.id === path.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              className="paths-tab"
              onClick={() => choosePath(p.id)}
              onKeyDown={(e) => {
                const i = LEARNING_PATHS.findIndex((x) => x.id === p.id);
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  const next = LEARNING_PATHS[(i + (e.key === 'ArrowRight' ? 1 : LEARNING_PATHS.length - 1)) % LEARNING_PATHS.length];
                  choosePath(next.id);
                  (e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[LEARNING_PATHS.indexOf(next)])?.focus();
                }
              }}
            >
              <span className="paths-tab-level">{p.level}</span>
              <span className="paths-tab-title">{p.title}</span>
              <span className="paths-tab-meter" aria-hidden="true">
                <span style={{ transform: `scaleX(${total ? n / total : 0})` }} />
              </span>
              <span className="paths-tab-count">
                {n}/{total} ders
              </span>
            </button>
          );
        })}
      </div>

      <section className="paths-panel" role="tabpanel" aria-label={path.title}>
        <div className="paths-panel-head">
          <div>
            <h2>{path.title}</h2>
            <p>
              <strong>Hedef:</strong> {path.goal}
            </p>
            <p>
              <strong>Sonunda:</strong> {path.outcome}
            </p>
          </div>
          <div className="paths-panel-side">
            <span className="paths-big">
              {pathDone}/{steps.length}
            </span>
            <span className="paths-muted">
              <Clock size={13} aria-hidden="true" /> {remainingMin > 0 ? `yaklaşık ${remainingMin} dk kaldı` : 'yol tamamlandı'}
            </span>
            {nextStep && (
              <button type="button" className="btn btn-primary" onClick={() => onNavigate(nextStep.module.id, nextStep.lesson.id)}>
                Sıradaki derse git <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <ol className="paths-steps">
          {steps.map(({ module, lesson }, i) => {
            const isDone = done.has(lesson.id);
            const isNext = nextStep?.lesson.id === lesson.id;
            return (
              <li key={lesson.id} data-state={isDone ? 'done' : isNext ? 'next' : 'todo'}>
                <button type="button" className="paths-step" onClick={() => onNavigate(module.id, lesson.id)}>
                  <span className="paths-step-icon" aria-hidden="true">
                    {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  </span>
                  <span className="paths-step-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="paths-step-body">
                    <span className="paths-step-title">{lesson.title}</span>
                    <span className="paths-step-meta">
                      M{module.number} · {module.shortTitle} · {lesson.difficulty} · {lesson.estimatedMinutes} dk
                    </span>
                  </span>
                  <span className="sr-only">{isDone ? 'tamamlandı' : isNext ? 'sıradaki ders' : 'tamamlanmadı'}</span>
                  {isNext && <span className="paths-step-tag">Sıradaki</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="paths-modules" aria-label="Modül ilerlemesi">
        <h2>Bütün modüller</h2>
        <ul>
          {modules.map((m) => {
            const total = m.lessons.length;
            const n = m.lessons.filter((l) => done.has(l.id)).length;
            const quiz = Object.entries(quizScores).find(([k]) => k === m.id || k.startsWith(`${m.id}:`))?.[1];
            const first = m.lessons.find((l) => !done.has(l.id)) ?? m.lessons[0];
            return (
              <li key={m.id}>
                <button type="button" className="paths-module" onClick={() => onNavigate(m.id, first.id)}>
                  <span className="paths-module-num">{String(m.number).padStart(2, '0')}</span>
                  <span className="paths-module-body">
                    <span className="paths-module-title">{m.shortTitle}</span>
                    <span className="paths-tab-meter" aria-hidden="true">
                      <span style={{ transform: `scaleX(${total ? n / total : 0})` }} />
                    </span>
                  </span>
                  <span className="paths-module-count">
                    {n}/{total}
                    {quiz ? ` · test ${quiz.score}/${quiz.total}` : ''}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
