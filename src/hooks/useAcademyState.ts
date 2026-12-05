import { useEffect, useState } from 'react';
import { AgentPlatform, NoteDraft, OperatingSystem, PersonalNote } from '../types/academy';

const STORAGE_KEYS = {
  theme: 'iba_theme_v1',
  os: 'iba_os_v2',
  agent: 'iba_agent_v1',
  sidebarCollapsed: 'iba_sidebar_collapsed_v2',
  completed: 'iba_completed_lessons_v1',
  quizScores: 'iba_quiz_scores_v1',
  notes: 'iba_personal_notes_v1',
  lastLocation: 'iba_last_location_v1',
  setupChecks: 'iba_setup_checks_v2',
};

export interface SavedLocation {
  moduleId: string;
  lessonId: string;
}

function detectInitialOS(): OperatingSystem {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.os);
    if (saved === 'macos' || saved === 'windows' || saved === 'linux') return saved;
  } catch {
    // ignore
  }
  if (typeof navigator !== 'undefined') {
    const ua = `${navigator.platform || ''} ${navigator.userAgent || ''}`.toLowerCase();
    if (ua.includes('mac')) return 'macos';
    if (ua.includes('linux') && !ua.includes('android')) return 'linux';
  }
  return 'windows';
}

export function useAcademyState(defaultModuleId: string, defaultLessonId: string) {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [os, setOS] = useState<OperatingSystem>(detectInitialOS);
  const [agent, setAgent] = useState<AgentPlatform>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.agent);
      if (saved === 'antigravity' || saved === 'claude') return saved;
    } catch {
      // Storage may be unavailable.
    }
    return 'codex';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.agent, agent);
    } catch {
      // Storage may be unavailable.
    }
  }, [agent]);

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.sidebarCollapsed) === 'true';
    } catch {
      return false;
    }
  });

  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.completed);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [quizScores, setQuizScores] = useState<Record<string, { score: number; total: number }>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.quizScores);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [notes, setNotes] = useState<PersonalNote[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.notes);
      const saved = raw ? JSON.parse(raw) : [];
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [setupChecks, setSetupChecks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.setupChecks);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [location, setLocation] = useState<SavedLocation>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.lastLocation);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.moduleId && parsed.lessonId) return parsed;
      }
    } catch {
      // ignore
    }
    return { moduleId: defaultModuleId, lessonId: defaultLessonId };
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.os, os);
    } catch {
      // ignore
    }
  }, [os]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, String(sidebarCollapsed));
    } catch {
      // ignore
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedLessons));
    } catch {
      // ignore
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.quizScores, JSON.stringify(quizScores));
    } catch {
      // ignore
    }
  }, [quizScores]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.setupChecks, JSON.stringify(setupChecks));
    } catch {
      // ignore
    }
  }, [setupChecks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lastLocation, JSON.stringify(location));
    } catch {
      // ignore
    }
  }, [location]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const toggleSetupCheck = (stepId: string) => {
    setSetupChecks((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const saveQuizScore = (moduleId: string, score: number, total: number) => {
    setQuizScores((prev) => ({ ...prev, [moduleId]: { score, total } }));
  };

  const addNote = (draft: NoteDraft, templateId?: string) => {
    const newNote: PersonalNote = {
      ...draft,
      id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: draft.title.trim() || 'Başlıksız Not',
      updatedAt: new Date().toLocaleString('tr-TR'),
      templateId,
    };
    setNotes((prev) => templateId && prev.some((note) => note.templateId === templateId) ? prev : [newNote, ...prev]);
  };

  const updateNote = (id: string, draft: NoteDraft) => {
    const updatedAt = new Date().toLocaleString('tr-TR');
    setNotes((prev) => {
      const note = prev.find((item) => item.id === id);
      if (!note) return prev;
      return [
        { ...note, ...draft, title: draft.title.trim() || 'Başlıksız Not', updatedAt },
        ...prev.filter((item) => item.id !== id),
      ];
    });
  };

  const toggleNotePin = (id: string) => {
    setNotes((prev) => prev.map((note) => note.id === id ? { ...note, pinned: !note.pinned } : note));
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return {
    theme,
    toggleTheme,
    os,
    setOS,
    agent,
    setAgent,
    sidebarCollapsed,
    setSidebarCollapsed,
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
  };
}
