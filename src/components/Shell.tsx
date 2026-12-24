import React, { useMemo, useState } from 'react';
import {
  Bell,
  BookMarked,
  BookOpen,
  FileSearch,
  FolderHeart,
  Globe,
  GraduationCap,
  Home,
  Menu,
  MessageSquareText,
  Monitor,
  Moon,
  PenTool,
  Radio,
  Scale,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { NAV_GROUPS, UI } from '../i18n/translations';
import { DICTIONARY_ENTRIES, STRUCTURAL_DOCUMENTS } from '../data/seed';
import type { Language, PageId } from '../types/mizan';

const PAGE_ICONS: Record<PageId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  library: BookOpen,
  search: Search,
  sources: Radio,
  dictionary: BookMarked,
  assistant: MessageSquareText,
  analysis: FileSearch,
  study: GraduationCap,
  research: PenTool,
  history: FolderHeart,
  collaboration: Users,
  admin: ShieldCheck,
  settings: Settings,
};

export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    page,
    setPage,
    language,
    setLanguage,
    themeMode,
    cycleThemeMode,
    isOnline,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    globalSearchOpen,
    setGlobalSearchOpen,
    projects,
    setSelectedDocumentId,
  } = useMizan();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navigate = (target: PageId) => {
    setPage(target);
    setMobileNavOpen(false);
    setGlobalSearchOpen(false);
  };

  const globalResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    const pages = NAV_GROUPS.flatMap((g) => g.items).filter((item) =>
      !q
        ? true
        : item.label.fr.toLowerCase().includes(q) ||
          item.label.ar.toLowerCase().includes(q) ||
          item.label.en.toLowerCase().includes(q)
    );
    const terms = q
      ? DICTIONARY_ENTRIES.filter(
          (d) =>
            d.terms.fr.toLowerCase().includes(q) ||
            d.terms.ar.toLowerCase().includes(q) ||
            d.terms.en.toLowerCase().includes(q)
        )
      : DICTIONARY_ENTRIES.slice(0, 3);
    const docs = q
      ? STRUCTURAL_DOCUMENTS.filter(
          (d) =>
            d.title.fr.toLowerCase().includes(q) ||
            d.title.ar.toLowerCase().includes(q) ||
            d.title.en.toLowerCase().includes(q) ||
            d.referenceCode.toLowerCase().includes(q)
        )
      : STRUCTURAL_DOCUMENTS.slice(0, 3);
    const localProjects = q
      ? projects.filter((p) => p.title.toLowerCase().includes(q))
      : projects.slice(0, 2);

    return { pages: pages.slice(0, 6), terms: terms.slice(0, 4), docs: docs.slice(0, 4), localProjects };
  }, [globalQuery, projects]);

  const ThemeIcon = themeMode === 'light' ? Sun : themeMode === 'dark' ? Moon : Monitor;
  const themeLabel =
    themeMode === 'light'
      ? UI.themeLight[language]
      : themeMode === 'dark'
      ? UI.themeDark[language]
      : UI.themeSystem[language];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5 border-b border-[var(--border-hairline)]">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-start focus-visible:rounded"
        >
          <Scale className="h-5 w-5 text-[var(--brass)] shrink-0" aria-hidden="true" />
          <span className="font-serif-display text-xl font-bold tracking-tight text-[var(--ink-primary)] whitespace-nowrap">
            MIZAN
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
          aria-label={UI.close[language]}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6" aria-label="Navigation principale">
        {NAV_GROUPS.map((group) => (
          <div key={group.title.fr}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold tracking-wider text-[var(--ink-muted)]">
              {group.title[language]}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = PAGE_ICONS[item.id];
                const active = page === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigate(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label[language]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs text-[var(--ink-muted)]">
        <p className="font-medium text-[var(--ink-secondary)]">{UI.part1Notice[language]}</p>
        <p className="mt-0.5 leading-snug">{UI.saveLocal[language]}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Desktop persistent sidebar (auto-flips to right in RTL) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[var(--bg-sidebar)] border-e border-[var(--border-hairline)]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-[var(--bg-sidebar)] h-full shadow-xl border-e border-[var(--border-hairline)]">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean single-row top bar */}
        <header className="sticky top-0 z-30 h-16 bg-[var(--bg-canvas)]/95 backdrop-blur border-b border-[var(--border-hairline)] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shrink-0"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setGlobalSearchOpen(true)}
              className="flex items-center gap-2.5 h-10 px-3 sm:w-72 md:w-80 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-muted)] hover:border-[var(--border-strong)] transition-colors min-w-0"
              aria-label={UI.globalSearchPlaceholder[language]}
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate hidden sm:inline">{UI.globalSearchPlaceholder[language]}</span>
              <span className="hidden md:inline ms-auto font-mono-ref text-[11px] text-[var(--ink-muted)]">
                ⌘K
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isOnline && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[var(--status-review)] me-1">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                {language === 'ar' ? 'غير متصل' : language === 'en' ? 'Offline' : 'Hors ligne'}
              </span>
            )}

            {/* Language switch */}
            <div
              className="flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
              role="group"
              aria-label="Language"
            >
              {(['ar', 'fr', 'en'] as Language[]).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setLanguage(lng)}
                  aria-pressed={language === lng}
                  className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    language === lng
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {lng.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Theme cycle button */}
            <button
              type="button"
              onClick={cycleThemeMode}
              className="inline-flex h-10 items-center gap-1.5 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0"
              aria-label={`${themeLabel} — changer le thème`}
              title={themeLabel}
            >
              <ThemeIcon className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            {/* Notifications popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="inline-flex h-10 items-center justify-center gap-1.5 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors shrink-0 relative"
                aria-label="Notifications"
                aria-expanded={notifOpen}
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {unreadCount > 0 && (
                  <span className="tabular-nums text-[11px] font-semibold text-[var(--brass)]">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute end-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-lg z-40">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-hairline)]">
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {language === 'ar' ? 'الإشعارات' : language === 'en' ? 'Notifications' : 'Notifications'}
                      {unreadCount > 0 ? ` (${unreadCount})` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => markAllNotificationsRead()}
                      className="text-xs text-[var(--accent)] hover:underline whitespace-nowrap"
                    >
                      {language === 'ar' ? 'قراءة الكل' : language === 'en' ? 'Mark all read' : 'Tout lire'}
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border-hairline)]">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => markNotificationRead(n.id)}
                        className={`w-full text-start px-4 py-3 text-xs transition-colors hover:bg-[var(--bg-subtle)] ${
                          n.read ? 'opacity-70' : ''
                        }`}
                      >
                        <p className="font-semibold text-[var(--ink-primary)]">{n.title[language]}</p>
                        <p className="mt-1 text-[var(--ink-secondary)] leading-relaxed">{n.body[language]}</p>
                        <p className="mt-1 text-[var(--ink-muted)] tabular-nums">{n.date}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {children}
        </main>

        {/* Quiet institutional footer */}
        <footer className="border-t border-[var(--border-hairline)] px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-6xl mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--ink-muted)]">
            <p className="max-w-2xl leading-relaxed">{UI.disclaimerLegal[language]}</p>
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => navigate('sources')}
                className="hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap"
              >
                {language === 'ar' ? 'المصادر الرسمية' : language === 'en' ? 'Official sources' : 'Sources officielles'}
              </button>
              <button
                type="button"
                onClick={() => navigate('settings')}
                className="hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap"
              >
                {language === 'ar' ? 'الخصوصية والمساعدة' : language === 'en' ? 'Privacy & help' : 'Confidentialité & aide'}
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Search Modal (distinct from specialized Legal Search Engine) */}
      {globalSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-label={UI.globalSearchPlaceholder[language]}
          onClick={() => setGlobalSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-hairline)]">
              <Globe className="h-4 w-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
              <input
                autoFocus
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder={UI.globalSearchPlaceholder[language]}
                className="flex-1 bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none"
              />
              <button
                type="button"
                onClick={() => setGlobalSearchOpen(false)}
                className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                aria-label={UI.close[language]}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="px-4 py-2 bg-[var(--bg-subtle)] text-[11px] text-[var(--ink-secondary)] border-b border-[var(--border-hairline)]">
              {UI.globalSearchNote[language]}
            </div>
            <div className="max-h-96 overflow-y-auto p-3 space-y-4">
              {globalResults.pages.length > 0 && (
                <div>
                  <p className="px-2 mb-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                    {language === 'ar' ? 'الصفحات' : language === 'en' ? 'Pages' : 'Pages & modules'}
                  </p>
                  {globalResults.pages.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className="w-full text-start px-3 py-2 rounded-md text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      {item.label[language]}
                    </button>
                  ))}
                </div>
              )}
              {globalResults.docs.length > 0 && (
                <div>
                  <p className="px-2 mb-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                    {language === 'ar' ? 'بطاقات المكتبة' : language === 'en' ? 'Library records' : 'Fiches de bibliothèque'}
                  </p>
                  {globalResults.docs.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setSelectedDocumentId(doc.id);
                        navigate('library');
                      }}
                      className="w-full text-start px-3 py-2 rounded-md text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{doc.title[language]}</span>
                      <span className="font-mono-ref text-[11px] text-[var(--ink-muted)] shrink-0">
                        {doc.referenceCode}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {globalResults.terms.length > 0 && (
                <div>
                  <p className="px-2 mb-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                    {language === 'ar' ? 'المعجم القانوني' : language === 'en' ? 'Dictionary' : 'Dictionnaire'}
                  </p>
                  {globalResults.terms.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => navigate('dictionary')}
                      className="w-full text-start px-3 py-2 rounded-md text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      {t.terms[language]}
                    </button>
                  ))}
                </div>
              )}
              {globalResults.localProjects.length > 0 && (
                <div>
                  <p className="px-2 mb-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                    {language === 'ar' ? 'المشاريع المحلية' : language === 'en' ? 'Local drafts' : 'Projets locaux'}
                  </p>
                  {globalResults.localProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => navigate('research')}
                      className="w-full text-start px-3 py-2 rounded-md text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              )}
              <div className="pt-2 border-t border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => navigate('search')}
                  className="w-full text-start px-3 py-2 rounded-md text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                >
                  {language === 'ar'
                    ? 'الانتقال إلى محرك البحث القانوني المتخصص ←'
                    : language === 'en'
                    ? 'Go to specialized legal text search →'
                    : 'Ouvrir le moteur spécialisé des textes juridiques →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
