import React, { useEffect, useMemo, useState } from 'react';
import { MODULES } from './data';
import { getSetupModule, module5Setup } from './data/module5-codex';
import { useAcademyState } from './hooks/useAcademyState';
import { ActiveView } from './types/academy';
import { AmbientBackground } from './components/AmbientBackground';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { LessonRenderer } from './components/LessonRenderer';
import { SearchModal } from './components/SearchModal';
const KnowledgeMapView = React.lazy(() => import('./components/KnowledgeMapView').then((m) => ({ default: m.KnowledgeMapView })));
const SourcesView = React.lazy(() => import('./components/SourcesView').then((m) => ({ default: m.SourcesView })));
const SetupProcessView = React.lazy(() => import('./components/SetupProcessView').then((m) => ({ default: m.SetupProcessView })));
const GlossaryView = React.lazy(() => import('./components/GlossaryView').then((m) => ({ default: m.GlossaryView })));
const NotesView = React.lazy(() => import('./components/NotesView').then((m) => ({ default: m.NotesView })));
const PathsView = React.lazy(() => import('./components/PathsView').then((m) => ({ default: m.PathsView })));

export function App() {
  const defaultMod = MODULES[0];
  const defaultLesson = defaultMod.lessons[0];

  const {
    theme,
    toggleTheme,
    os,
    setOS,
    agent,
    setAgent,
    sidebarCollapsed,
    toggleSidebar,
    completedLessons,
    toggleLessonComplete,
    setupChecks,
    toggleSetupCheck,
    quizScores,
    saveQuizScore,
    notes,
    addNote,
    updateNote,
    toggleNotePin,
    deleteNote,
    location,
    setLocation,
  } = useAcademyState(defaultMod.id, defaultLesson.id);

  const [activeView, setActiveView] = useState<ActiveView>('lesson');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const flatLessons = useMemo(() => {
    const arr: { moduleId: string; lessonId: string }[] = [];
    for (const m of MODULES) {
      for (const l of m.lessons) {
        arr.push({ moduleId: m.id, lessonId: l.id });
      }
    }
    return arr;
  }, []);

  const setupModule = useMemo(() => getSetupModule(os, agent), [os, agent]);
  const searchableModules = useMemo(
    () => MODULES.map((module) => module.id === setupModule.id ? setupModule : module),
    [setupModule],
  );
  const activeModule = searchableModules.find((m) => m.id === location.moduleId) || defaultMod;
  const isSetupLesson = activeModule.id === module5Setup.id;
  const quizKey = isSetupLesson ? `${activeModule.id}:${os}:${agent}` : activeModule.id;
  const legacyQuizScore = isSetupLesson && os === 'windows' && agent === 'codex'
    ? quizScores[module5Setup.id]
    : undefined;
  const activeLesson =
    activeModule.lessons.find((l) => l.id === location.lessonId) || activeModule.lessons[0];

  const currentFlatIndex = flatLessons.findIndex(
    (item) => item.moduleId === activeModule.id && item.lessonId === activeLesson.id
  );

  const goToLesson = (moduleId: string, lessonId: string) => {
    setLocation({ moduleId, lessonId });
    setActiveView('lesson');
    window.scrollTo({ top: 0 });
  };

  const goPrev = () => {
    const prev = flatLessons[currentFlatIndex - 1];
    if (prev) goToLesson(prev.moduleId, prev.lessonId);
  };
  const goNext = () => {
    const next = flatLessons[currentFlatIndex + 1];
    if (next) goToLesson(next.moduleId, next.lessonId);
  };

  // Alt+← / Alt+→ moves between lessons (ignored while typing in a field)
  useEffect(() => {
    if (activeView !== 'lesson') return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft') goPrev();
      else goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const goToVideoLesson = (moduleId: string, lessonId?: string) => {
    const mod = MODULES.find((m) => m.id === moduleId);
    if (mod && mod.lessons[0]) {
      goToLesson(mod.id, lessonId ?? mod.lessons[0].id);
    }
  };

  const handleSelectView = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">İçeriğe atla</a>
      <AmbientBackground />

      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        os={os}
        onChangeOS={setOS}
        activeView={activeView}
        onSelectView={handleSelectView}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        notesCount={notes.length}
      />

      <div className="app-body-shell">
        <Sidebar
          modules={MODULES}
          activeView={activeView}
          activeModuleId={activeModule.id}
          activeLessonId={activeLesson.id}
          completedLessons={completedLessons}
          quizScores={quizScores}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onSelectLesson={goToLesson}
        />

        <div className="main-area">
          <main className="content-container" id="main-content" tabIndex={-1}>
            <React.Suspense fallback={<div className="sim-loading" role="status">Yükleniyor…</div>}>
            {activeView === 'lesson' && (
              <LessonRenderer
                module={activeModule}
                lesson={activeLesson}
                os={os}
                setupSelection={isSetupLesson ? { agent, onChangeAgent: setAgent, onChangeOS: setOS } : undefined}
                quizKey={quizKey}
                isCompleted={completedLessons.includes(activeLesson.id)}
                onToggleComplete={() => toggleLessonComplete(activeLesson.id)}
                hasPrev={currentFlatIndex > 0}
                hasNext={currentFlatIndex >= 0 && currentFlatIndex < flatLessons.length - 1}
                onPrev={goPrev}
                onNext={goNext}
                isLastLessonInModule={
                  activeModule.lessons[activeModule.lessons.length - 1]?.id === activeLesson.id
                }
                savedQuizScore={quizScores[quizKey] ?? legacyQuizScore}
                onCompleteQuiz={(score, total) => saveQuizScore(quizKey, score, total)}
                onOpenGlossary={() => handleSelectView('glossary')}
              />
            )}

            {activeView === 'setup' && (
              <SetupProcessView
                os={os}
                onChangeOS={setOS}
                agent={agent}
                onChangeAgent={setAgent}
                checkedSteps={setupChecks}
                onToggleCheck={toggleSetupCheck}
              />
            )}

            {activeView === 'paths' && (
              <PathsView
                modules={searchableModules}
                completedLessons={completedLessons}
                quizScores={quizScores}
                location={{ moduleId: activeModule.id, lessonId: activeLesson.id }}
                onNavigate={goToLesson}
              />
            )}

            {activeView === 'map' && <KnowledgeMapView onNavigate={goToLesson} />}

            {activeView === 'glossary' && <GlossaryView onNavigate={goToLesson} />}

            {activeView === 'notes' && (
              <NotesView
                notes={notes}
                modules={MODULES}
                activeModuleId={activeModule.id}
                onAddNote={addNote}
                onUpdateNote={updateNote}
                onTogglePin={toggleNotePin}
                onDeleteNote={deleteNote}
              />
            )}

            {activeView === 'sources' && (
              <SourcesView onNavigate={goToVideoLesson} />
            )}
            </React.Suspense>
          </main>
        </div>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        modules={searchableModules}
        onNavigate={goToLesson}
      />
    </>
  );
}

export default App;
