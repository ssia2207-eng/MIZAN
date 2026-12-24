import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AccessibilitySettings,
  AppNotification,
  ApprovalRequest,
  CollaborationInvite,
  FavoriteFolder,
  HistoryEntry,
  Language,
  LocalUserProfile,
  PageId,
  ResearchProject,
  StudyFlashcard,
  ThemeMode,
  UserRole,
} from '../types/mizan';
import {
  INITIAL_APPROVALS,
  INITIAL_COLLAB_INVITES,
  INITIAL_FLASHCARDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
} from '../data/seed';
import { advanceLeitnerCard } from '../utils/logic';

const STORAGE_KEY = 'mizan_part1_local_state_v1';

interface PersistedState {
  language: Language;
  themeMode: ThemeMode;
  a11y: AccessibilitySettings;
  profile: LocalUserProfile;
  favoriteFolders: FavoriteFolder[];
  history: HistoryEntry[];
  projects: ResearchProject[];
  flashcards: StudyFlashcard[];
  notifications: AppNotification[];
  approvals: ApprovalRequest[];
  invites: CollaborationInvite[];
  quizStats: { answered: number; correct: number; weakIds: string[] };
}

const DEFAULT_PERSISTED: PersistedState = {
  language: 'ar',
  themeMode: 'system',
  a11y: { largeText: false, highContrast: false, reduceMotion: false },
  profile: {
    displayName: 'Invité local',
    role: 'student',
    institution: '',
    interests: ['Droit constitutionnel', 'Méthodologie juridique'],
  },
  favoriteFolders: [
    { id: 'fld-general', name: 'Général', documentIds: ['tpl-constitution-dz', 'tpl-gazette'] },
    { id: 'fld-memoire', name: 'Mémoire & recherche', documentIds: ['tpl-journals'] },
  ],
  history: [],
  projects: INITIAL_PROJECTS,
  flashcards: INITIAL_FLASHCARDS,
  notifications: INITIAL_NOTIFICATIONS,
  approvals: INITIAL_APPROVALS,
  invites: INITIAL_COLLAB_INVITES,
  quizStats: { answered: 0, correct: 0, weakIds: [] },
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
      a11y: { ...DEFAULT_PERSISTED.a11y, ...(parsed.a11y || {}) },
      profile: { ...DEFAULT_PERSISTED.profile, ...(parsed.profile || {}) },
      quizStats: { ...DEFAULT_PERSISTED.quizStats, ...(parsed.quizStats || {}) },
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

interface MizanContextValue extends PersistedState {
  page: PageId;
  setPage: (p: PageId) => void;
  effectiveTheme: 'light' | 'dark';
  isOnline: boolean;
  selectedDocumentId: string | null;
  setSelectedDocumentId: (id: string | null) => void;
  globalSearchOpen: boolean;
  setGlobalSearchOpen: (open: boolean) => void;
  setLanguage: (lang: Language) => void;
  setThemeMode: (mode: ThemeMode) => void;
  cycleThemeMode: () => void;
  setA11y: (patch: Partial<AccessibilitySettings>) => void;
  updateProfile: (patch: Partial<LocalUserProfile>) => void;
  setPreviewRole: (role: UserRole) => void;
  toggleFavorite: (docId: string, folderId?: string) => void;
  createFolder: (name: string) => void;
  deleteFolder: (folderId: string) => void;
  isDocumentFavorite: (docId: string) => boolean;
  recordHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
  deleteHistoryItem: (id: string) => void;
  clearHistory: () => void;
  upsertProject: (project: ResearchProject) => void;
  deleteProject: (id: string) => void;
  reviewFlashcard: (id: string, remembered: boolean) => void;
  recordQuizAttempt: (questionId: string, isCorrect: boolean) => void;
  resetStudyProgress: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  decideApprovalLocal: (id: string, decision: 'approved' | 'rejected') => void;
  addInviteLocal: (invite: Omit<CollaborationInvite, 'id' | 'status' | 'createdAt'>) => void;
  revokeInviteLocal: (id: string) => void;
  exportLocalDataJson: () => string;
}

const MizanContext = createContext<MizanContextValue | null>(null);

export const MizanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [page, setPageState] = useState<PageId>('home');
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false
  );
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  // Persist to localStorage (UI prefs & local Part 1 drafts only)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  // Listen to OS color scheme
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Listen to online/offline status
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const effectiveTheme: 'light' | 'dark' =
    state.themeMode === 'system' ? (systemDark ? 'dark' : 'light') : state.themeMode;

  // Apply lang, dir, dark class, and a11y classes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.lang = state.language;
    root.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    root.classList.toggle('dark', effectiveTheme === 'dark');
    root.classList.toggle('a11y-large', state.a11y.largeText);
    root.classList.toggle('a11y-contrast', state.a11y.highContrast);
    root.classList.toggle('a11y-reduce-motion', state.a11y.reduceMotion);
  }, [state.language, effectiveTheme, state.a11y]);

  // Sync URL hash for convenient back/forward and bookmarking
  useEffect(() => {
    const allowed: PageId[] = [
      'home', 'library', 'search', 'assistant', 'analysis', 'study',
      'research', 'dictionary', 'sources', 'history', 'collaboration', 'admin', 'settings',
    ];
    const fromHash = window.location.hash.replace('#/', '').replace('#', '') as PageId;
    if (allowed.includes(fromHash)) setPageState(fromHash);
    const onHash = () => {
      const next = window.location.hash.replace('#/', '').replace('#', '') as PageId;
      if (allowed.includes(next)) setPageState(next);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const setPage = (p: PageId) => {
    setPageState(p);
    if (window.location.hash !== `#/${p}`) {
      window.history.pushState(null, '', `#/${p}`);
    }
    window.scrollTo({ top: 0, behavior: state.a11y.reduceMotion ? 'auto' : 'smooth' });
  };

  // Global keyboard shortcut Cmd/Ctrl + K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && globalSearchOpen) {
        setGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [globalSearchOpen]);

  const value = useMemo<MizanContextValue>(
    () => ({
      ...state,
      page,
      setPage,
      effectiveTheme,
      isOnline,
      selectedDocumentId,
      setSelectedDocumentId,
      globalSearchOpen,
      setGlobalSearchOpen,
      setLanguage: (language) => setState((s) => ({ ...s, language })),
      setThemeMode: (themeMode) => setState((s) => ({ ...s, themeMode })),
      cycleThemeMode: () =>
        setState((s) => {
          const order: ThemeMode[] = ['light', 'dark', 'system'];
          const next = order[(order.indexOf(s.themeMode) + 1) % order.length];
          return { ...s, themeMode: next };
        }),
      setA11y: (patch) => setState((s) => ({ ...s, a11y: { ...s.a11y, ...patch } })),
      updateProfile: (patch) => setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
      setPreviewRole: (role) => setState((s) => ({ ...s, profile: { ...s.profile, role } })),
      toggleFavorite: (docId, folderId = 'fld-general') =>
        setState((s) => {
          const existsAnywhere = s.favoriteFolders.some((f) => f.documentIds.includes(docId));
          if (existsAnywhere) {
            return {
              ...s,
              favoriteFolders: s.favoriteFolders.map((f) => ({
                ...f,
                documentIds: f.documentIds.filter((id) => id !== docId),
              })),
            };
          }
          return {
            ...s,
            favoriteFolders: s.favoriteFolders.map((f) =>
              f.id === folderId ? { ...f, documentIds: [...f.documentIds, docId] } : f
            ),
          };
        }),
      createFolder: (name) => {
        const clean = name.trim();
        if (!clean) return;
        setState((s) => ({
          ...s,
          favoriteFolders: [
            ...s.favoriteFolders,
            { id: `fld-${Date.now()}`, name: clean, documentIds: [] },
          ],
        }));
      },
      deleteFolder: (folderId) => {
        if (folderId === 'fld-general') return;
        setState((s) => ({
          ...s,
          favoriteFolders: s.favoriteFolders.filter((f) => f.id !== folderId),
        }));
      },
      isDocumentFavorite: (docId) => state.favoriteFolders.some((f) => f.documentIds.includes(docId)),
      recordHistory: (entry) =>
        setState((s) => {
          const item: HistoryEntry = {
            ...entry,
            id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            timestamp: new Date().toLocaleString(),
          };
          return { ...s, history: [item, ...s.history.filter((h) => h.label !== entry.label)].slice(0, 60) };
        }),
      deleteHistoryItem: (id) =>
        setState((s) => ({ ...s, history: s.history.filter((h) => h.id !== id) })),
      clearHistory: () => setState((s) => ({ ...s, history: [] })),
      upsertProject: (project) =>
        setState((s) => {
          const idx = s.projects.findIndex((p) => p.id === project.id);
          const next = [...s.projects];
          if (idx >= 0) next[idx] = project;
          else next.unshift(project);
          return { ...s, projects: next };
        }),
      deleteProject: (id) =>
        setState((s) => ({ ...s, projects: s.projects.filter((p) => p.id !== id) })),
      reviewFlashcard: (id, remembered) =>
        setState((s) => ({
          ...s,
          flashcards: s.flashcards.map((c) => (c.id === id ? advanceLeitnerCard(c, remembered) : c)),
        })),
      recordQuizAttempt: (questionId, isCorrect) =>
        setState((s) => {
          const weakSet = new Set(s.quizStats.weakIds);
          if (isCorrect) weakSet.delete(questionId);
          else weakSet.add(questionId);
          return {
            ...s,
            quizStats: {
              answered: s.quizStats.answered + 1,
              correct: s.quizStats.correct + (isCorrect ? 1 : 0),
              weakIds: Array.from(weakSet),
            },
          };
        }),
      resetStudyProgress: () =>
        setState((s) => ({
          ...s,
          flashcards: INITIAL_FLASHCARDS,
          quizStats: { answered: 0, correct: 0, weakIds: [] },
        })),
      markNotificationRead: (id) =>
        setState((s) => ({
          ...s,
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      markAllNotificationsRead: () =>
        setState((s) => ({
          ...s,
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),
      decideApprovalLocal: (id, decision) =>
        setState((s) => ({
          ...s,
          approvals: s.approvals.map((a) =>
            a.id === id
              ? {
                  ...a,
                  decision,
                  executedBy: `${s.profile.displayName} (aperçu local — non appliqué serveur)`,
                  timestamp: new Date().toLocaleString(),
                }
              : a
          ),
        })),
      addInviteLocal: (invite) =>
        setState((s) => ({
          ...s,
          invites: [
            {
              ...invite,
              id: `col-${Date.now()}`,
              status: 'pending',
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...s.invites,
          ],
        })),
      revokeInviteLocal: (id) =>
        setState((s) => ({
          ...s,
          invites: s.invites.map((i) => (i.id === id ? { ...i, status: 'revoked' } : i)),
        })),
      exportLocalDataJson: () => JSON.stringify(state, null, 2),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, page, effectiveTheme, isOnline, selectedDocumentId, globalSearchOpen]
  );

  return <MizanContext.Provider value={value}>{children}</MizanContext.Provider>;
};

export function useMizan(): MizanContextValue {
  const ctx = useContext(MizanContext);
  if (!ctx) throw new Error('useMizan must be used inside MizanProvider');
  return ctx;
}
