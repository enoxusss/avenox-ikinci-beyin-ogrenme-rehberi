import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Layers,
  Play,
  X,
} from 'lucide-react';
import { ActiveView, Module } from '../types/academy';

interface SidebarProps {
  modules: Module[];
  activeView: ActiveView;
  activeModuleId: string;
  activeLessonId: string;
  completedLessons: string[];
  quizScores: Record<string, { score: number; total: number }>;
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectLesson: (moduleId: string, lessonId: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  activeView,
  activeModuleId,
  activeLessonId,
  completedLessons,
  quizScores,
  collapsed,
  mobileOpen,
  onCloseMobile,
  onSelectLesson,
}) => {
  const [filter, setFilter] = useState<'all' | 'remaining' | 'done'>('all');
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const m of modules) {
      initial[m.id] = true;
    }
    return initial;
  });

  // Always ensure the active module is expanded when navigating
  useEffect(() => {
    setOpenModules((prev) => ({ ...prev, [activeModuleId]: true }));
  }, [activeModuleId]);

  const toggleModule = (modId: string) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const allLessons = modules.flatMap((m) =>
    m.lessons.map((l) => ({ moduleId: m.id, lesson: l }))
  );
  const totalLessons = allLessons.length;
  const completedCount = completedLessons.length;
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const remainingMinutes = allLessons
    .filter((item) => !completedLessons.includes(item.lesson.id))
    .reduce((sum, item) => sum + item.lesson.estimatedMinutes, 0);

  const nextUnfinished = allLessons.find((item) => !completedLessons.includes(item.lesson.id));
  const completedQuizzes = new Set(Object.keys(quizScores).map((key) => key.split(':')[0])).size;

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onCloseMobile} />}
      <aside
        className={`sidebar glass-panel ${collapsed ? 'collapsed' : ''} ${
          mobileOpen ? 'open' : ''
        }`}
      >
        {/* Top Mastery & Quick Controls */}
        <div
          style={{
            padding: '14px 15px 12px',
            borderBottom: '1px solid var(--glass-border)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Layers size={15} style={{ color: 'var(--accent)' }} />
              <span
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-muted)',
                }}
              >
                Müfredat &amp; İlerleme
              </span>
            </div>
            <button
              type="button"
              className="btn btn-icon"
              onClick={onCloseMobile}
              aria-label="Menüyü Kapat"
              style={{
                width: 28,
                height: 28,
                display: mobileOpen ? 'inline-flex' : 'none',
              }}
            >
              <X size={15} />
            </button>
          </div>

          {/* Progress Card */}
          <div
            style={{
              padding: '11px 12px',
              borderRadius: 13,
              background: 'var(--glass-bg-subtle)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 650, color: 'var(--text-primary)' }}>
                {completedCount}/{totalLessons} Ders
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: pct === 100 ? 'var(--success)' : 'var(--accent)',
                }}
              >
                %{pct}
              </span>
            </div>
            <div
              style={{
                height: 6,
                borderRadius: 999,
                background: 'var(--glass-bg)',
                overflow: 'hidden',
                border: '1px solid var(--glass-border)',
              }}
            >
              <div
                className="progress-shimmer"
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  transition: 'width 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 8,
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={12} />
                {remainingMinutes > 0 ? `~${remainingMinutes} dk kaldı` : 'Tümü bitti!'}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Award size={12} style={{ color: 'var(--accent-purple)' }} />
                {completedQuizzes} test
              </span>
            </div>
          </div>

          {/* Quick Resume Button */}
          {nextUnfinished && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                onSelectLesson(nextUnfinished.moduleId, nextUnfinished.lesson.id);
                onCloseMobile();
              }}
              style={{
                width: '100%',
                marginTop: 9,
                padding: '7px 10px',
                fontSize: '0.77rem',
                justifyContent: 'flex-start',
                background: 'var(--accent-soft)',
                borderColor: 'rgba(56, 189, 248, 0.3)',
                color: 'var(--text-primary)',
              }}
            >
              <Play size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span
                style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                Devam Et: {nextUnfinished.lesson.title}
              </span>
            </button>
          )}

          {/* Filter Pills */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginTop: 10 }}>
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'remaining', label: 'Kalan' },
                { id: 'done', label: 'Biten' },
              ] as const
            ).map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  style={{
                    padding: '5px 6px',
                    borderRadius: 8,
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--glass-border)'}`,
                    background: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                    fontSize: '0.74rem',
                    fontWeight: active ? 650 : 500,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'all 0.16s ease',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Accordion Modules */}
        <nav className="sidebar-scroll" aria-label="Müfredat Navigasyonu">
          {modules.map((mod) => {
            const visibleLessons = mod.lessons.filter((l) => {
              const done = completedLessons.includes(l.id);
              if (filter === 'remaining') return !done;
              if (filter === 'done') return done;
              return true;
            });
            if (visibleLessons.length === 0) return null;

            const modDone = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const isExpanded = openModules[mod.id] !== false;
            const isAllModDone = modDone === mod.lessons.length;

            return (
              <div key={mod.id} style={{ marginBottom: 10 }}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`sidebar-${mod.id}`}
                  onClick={() => toggleModule(mod.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                    padding: '7px 8px',
                    borderRadius: 9,
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    color: 'var(--text-muted)',
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <ChevronDown
                      size={14}
                      style={{
                        flexShrink: 0,
                        transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                    <span
                      style={{
                        fontSize: '0.73rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.045em',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      M{mod.number} • {mod.shortTitle}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.71rem',
                      fontWeight: 650,
                      color: isAllModDone ? 'var(--success)' : 'var(--text-muted)',
                      flexShrink: 0,
                    }}
                  >
                    {modDone}/{mod.lessons.length}
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`sidebar-${mod.id}`}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                      marginTop: 2,
                      paddingLeft: 4,
                    }}
                  >
                    {visibleLessons.map((lesson) => {
                      const isActive =
                        activeView === 'lesson' &&
                        activeModuleId === mod.id &&
                        activeLessonId === lesson.id;
                      const isDone = completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          data-lesson-id={lesson.id}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => {
                            onSelectLesson(mod.id, lesson.id);
                            onCloseMobile();
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '8px 10px',
                            borderRadius: 10,
                            border: `1px solid ${isActive ? 'var(--accent)' : 'transparent'}`,
                            background: isActive ? 'var(--accent-soft)' : 'transparent',
                            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: isActive ? 650 : 450,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 8,
                            fontFamily: 'inherit',
                            lineHeight: 1.38,
                            transition: 'all 0.16s ease',
                          }}
                        >
                          {isDone ? (
                            <CheckCircle2
                              size={14}
                              strokeWidth={2}
                              style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }}
                            />
                          ) : isActive ? (
                            <BookOpen
                              size={14}
                              strokeWidth={2}
                              style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}
                            />
                          ) : (
                            <Circle
                              size={14}
                              strokeWidth={1.7}
                              style={{ color: 'var(--text-muted)', opacity: 0.5, flexShrink: 0, marginTop: 2 }}
                            />
                          )}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div>{lesson.title}</div>
                            <div
                              style={{
                                fontSize: '0.7rem',
                                color: 'var(--text-muted)',
                                marginTop: 2,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <span>{lesson.estimatedMinutes} dk</span>
                              <span>•</span>
                              <span>{lesson.difficulty}</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

      </aside>
    </>
  );
};
