import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Download,
  History,
  Plus,
  Printer,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { UI } from '../i18n/translations';
import {
  buildPrintPageStyle,
  countWords,
  detectMissingCitations,
  formatAcademicCitation,
} from '../utils/logic';
import { PageHeader } from '../components/ui';
import type { PrintSettings, ResearchProject } from '../types/mizan';

export const ResearchEditorPage: React.FC = () => {
  const { language, projects, upsertProject, deleteProject } = useMizan();

  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id || '');
  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || projects[0] || null,
    [projects, activeProjectId]
  );

  const [activeChapterId, setActiveChapterId] = useState(activeProject?.chapters[0]?.id || '');
  const activeChapter = useMemo(
    () =>
      activeProject?.chapters.find((c) => c.id === activeChapterId) ||
      activeProject?.chapters[0] ||
      null,
    [activeProject, activeChapterId]
  );

  const [bibAuthor, setBibAuthor] = useState('');
  const [bibTitle, setBibTitle] = useState('');
  const [bibYear, setBibYear] = useState('');
  const [bibSource, setBibSource] = useState('');
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [printOpen, setPrintOpen] = useState(false);

  const [printSettings, setPrintSettings] = useState<PrintSettings>({
    pageSelection: 'all',
    customRange: '1-2',
    paperFormat: 'A4',
    orientation: 'portrait',
    marginMm: 18,
    fontSizePt: 11,
  });

  const handleCreateProject = () => {
    const newId = `proj-${Date.now()}`;
    const chId = `ch-${Date.now()}`;
    const created: ResearchProject = {
      id: newId,
      title: language === 'ar' ? 'مشروع بحثي جديد' : language === 'en' ? 'New research project' : 'Nouveau projet académique',
      field: language === 'ar' ? 'القانون العام' : language === 'en' ? 'Public Law' : 'Droit public',
      updatedAt: new Date().toISOString().slice(0, 10),
      chapters: [{ id: chId, title: language === 'ar' ? 'مقدمة' : 'Introduction', content: '' }],
      bibliography: [],
      versions: [],
    };
    upsertProject(created);
    setActiveProjectId(newId);
    setActiveChapterId(chId);
  };

  const updateChapterContent = (content: string) => {
    if (!activeProject || !activeChapter) return;
    upsertProject({
      ...activeProject,
      updatedAt: new Date().toISOString().slice(0, 10),
      chapters: activeProject.chapters.map((c) =>
        c.id === activeChapter.id ? { ...c, content } : c
      ),
    });
  };

  const updateChapterTitle = (title: string) => {
    if (!activeProject || !activeChapter) return;
    upsertProject({
      ...activeProject,
      chapters: activeProject.chapters.map((c) =>
        c.id === activeChapter.id ? { ...c, title } : c
      ),
    });
  };

  const addChapter = () => {
    if (!activeProject) return;
    const id = `ch-${Date.now()}`;
    upsertProject({
      ...activeProject,
      chapters: [
        ...activeProject.chapters,
        {
          id,
          title: `${language === 'ar' ? 'فصل' : 'Chapitre'} ${activeProject.chapters.length}`,
          content: '',
        },
      ],
    });
    setActiveChapterId(id);
  };

  const saveVersionSnapshot = () => {
    if (!activeProject) return;
    const totalWords = activeProject.chapters.reduce((sum, c) => sum + countWords(c.content), 0);
    upsertProject({
      ...activeProject,
      updatedAt: new Date().toISOString().slice(0, 10),
      versions: [
        {
          id: `ver-${Date.now()}`,
          savedAt: new Date().toLocaleString(),
          note: language === 'ar' ? 'نسخة محلية محفوظة' : 'Instantané local',
          wordCount: totalWords,
        },
        ...activeProject.versions,
      ].slice(0, 15),
    });
    setSaveNotice(UI.saveLocal[language]);
    window.setTimeout(() => setSaveNotice(null), 2500);
  };

  const addBibliography = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject || !bibTitle.trim()) return;
    upsertProject({
      ...activeProject,
      bibliography: [
        ...activeProject.bibliography,
        {
          id: `bib-${Date.now()}`,
          author: bibAuthor.trim(),
          title: bibTitle.trim(),
          year: bibYear.trim(),
          source: bibSource.trim(),
          type: 'book',
          verified: false,
        },
      ],
    });
    setBibAuthor('');
    setBibTitle('');
    setBibYear('');
    setBibSource('');
  };

  const exportMarkdown = () => {
    if (!activeProject) return;
    const lines = [
      `# ${activeProject.title}`,
      `> ${activeProject.field} — ${activeProject.updatedAt}`,
      '',
      ...activeProject.chapters.flatMap((c) => [`## ${c.title}`, '', c.content, '']),
      '## Bibliographie',
      ...activeProject.bibliography.map((b) => `- ${formatAcademicCitation(b)}`),
    ].join('\n');
    const blob = new Blob([lines], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeProject.title.replace(/[^a-zA-Z0-9_-]/g, '_') || 'mizan_draft'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const missingCitations = useMemo(
    () => (activeChapter ? detectMissingCitations(activeChapter.content) : []),
    [activeChapter]
  );

  const printMetrics = buildPrintPageStyle(printSettings);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'تحرير محلي مع حفظ تلقائي' : language === 'en' ? 'Local academic drafting' : 'Rédaction académique & sauvegarde locale'}
        title={language === 'ar' ? 'فضاء البحث الأكاديمي' : language === 'en' ? 'Academic Research Editor' : 'Espace de recherche académique'}
        subtitle={
          language === 'ar'
            ? 'إدارة المشاريع والفصول والمراجع وسجل النسخ، مع تصدير Markdown ومعاينة طباعة قابلة للضبط.'
            : language === 'en'
            ? 'Manage projects, chapters, bibliography, and version snapshots, with Markdown export and configurable print preview.'
            : 'Gestion des projets, chapitres, bibliographies, historique local, signalement des sources manquantes, export Markdown et impression configurable.'
        }
        action={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCreateProject}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'ar' ? 'مشروع جديد' : language === 'en' ? 'New project' : 'Nouveau projet'}
            </button>
            <button
              type="button"
              onClick={exportMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {UI.export[language]} .md
            </button>
            <button
              type="button"
              onClick={() => setPrintOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              {UI.print[language]}
            </button>
          </div>
        }
      />

      {activeProject && (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Projects & Chapters column */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3">
              <label htmlFor="proj-select" className="block text-xs font-semibold text-[var(--ink-muted)]">
                {language === 'ar' ? 'المشاريع المحلية' : language === 'en' ? 'Local projects' : 'Projets locaux'}
              </label>
              <select
                id="proj-select"
                value={activeProject.id}
                onChange={(e) => {
                  setActiveProjectId(e.target.value);
                  const next = projects.find((p) => p.id === e.target.value);
                  if (next?.chapters[0]) setActiveChapterId(next.chapters[0].id);
                }}
                className="w-full h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)]"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>

              <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[var(--ink-muted)]">
                    {language === 'ar' ? 'الفصول' : language === 'en' ? 'Chapters' : 'Chapitres'}
                  </span>
                  <button
                    type="button"
                    onClick={addChapter}
                    className="text-xs text-[var(--accent)] hover:underline"
                  >
                    + {UI.add[language]}
                  </button>
                </div>
                {activeProject.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChapterId(ch.id)}
                    className={`w-full text-start px-2.5 py-1.5 rounded-md text-xs truncate ${
                      ch.id === activeChapter?.id
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {ch.title}
                  </button>
                ))}
              </div>

              {projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteProject(activeProject.id)}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--status-missing)] hover:underline pt-2"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {UI.delete[language]}
                </button>
              )}
            </div>

            {/* Version history */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3">
              <h2 className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                <History className="h-3.5 w-3.5 text-[var(--brass)]" aria-hidden="true" />
                {language === 'ar' ? 'سجل النسخ' : language === 'en' ? 'Version history' : 'Historique local'}
              </h2>
              {activeProject.versions.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">—</p>
              ) : (
                <ul className="space-y-2 text-[11px] text-[var(--ink-secondary)]">
                  {activeProject.versions.slice(0, 5).map((v) => (
                    <li key={v.id} className="border-t border-[var(--border-hairline)] pt-2 first:border-0 first:pt-0">
                      <p className="tabular-nums text-[var(--ink-muted)]">{v.savedAt}</p>
                      <p>{v.note} · {v.wordCount} mots</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>

          {/* Main editor */}
          <div className="lg:col-span-9 space-y-6">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  aria-label="Titre du projet"
                  value={activeProject.title}
                  onChange={(e) =>
                    upsertProject({ ...activeProject, title: e.target.value })
                  }
                  className="flex-1 min-w-[200px] font-serif-display text-xl font-semibold bg-transparent text-[var(--ink-primary)] border-b border-transparent focus:border-[var(--accent)] outline-none"
                />
                <div className="flex items-center gap-3">
                  {saveNotice && (
                    <span className="text-xs text-[var(--status-confirmed)]">{saveNotice}</span>
                  )}
                  <button
                    type="button"
                    onClick={saveVersionSnapshot}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] whitespace-nowrap"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    {language === 'ar' ? 'حفظ نسخة' : language === 'en' ? 'Save snapshot' : 'Créer une version'}
                  </button>
                </div>
              </div>

              {activeChapter && (
                <>
                  <input
                    type="text"
                    aria-label="Titre du chapitre"
                    value={activeChapter.title}
                    onChange={(e) => updateChapterTitle(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-medium text-[var(--ink-primary)]"
                  />
                  <textarea
                    aria-label="Contenu du chapitre"
                    rows={12}
                    value={activeChapter.content}
                    onChange={(e) => updateChapterContent(e.target.value)}
                    className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-sm leading-relaxed text-[var(--ink-primary)] resize-y"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                    <span>{countWords(activeChapter.content)} mots</span>
                    <span>{UI.saveLocal[language]}</span>
                  </div>

                  {missingCitations.length > 0 && (
                    <div className="rounded-lg bg-[var(--status-review-bg)] p-3.5 text-xs text-[var(--status-review)] space-y-1">
                      <p className="flex items-center gap-1.5 font-semibold">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {language === 'ar'
                          ? 'مقاطع قد تتطلب مرجعاً دقيقاً:'
                          : 'Passages pouvant nécessiter une source entre parenthèses :'}
                      </p>
                      <ul className="list-disc ps-5 space-y-1">
                        {missingCitations.slice(0, 3).map((m, idx) => (
                          <li key={idx}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Bibliography manager */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
              <h2 className="font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
                {language === 'ar' ? 'المراجع والببليوغرافيا' : language === 'en' ? 'References & bibliography' : 'Références et bibliographie'}
              </h2>
              <ul className="divide-y divide-[var(--border-hairline)] text-sm">
                {activeProject.bibliography.map((b) => (
                  <li key={b.id} className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[var(--ink-secondary)]">{formatAcademicCitation(b)}</span>
                    <button
                      type="button"
                      onClick={() =>
                        upsertProject({
                          ...activeProject,
                          bibliography: activeProject.bibliography.filter((x) => x.id !== b.id),
                        })
                      }
                      className="text-xs text-[var(--status-missing)] hover:underline shrink-0"
                    >
                      {UI.delete[language]}
                    </button>
                  </li>
                ))}
              </ul>
              <form onSubmit={addBibliography} className="grid gap-3 sm:grid-cols-4 pt-2 border-t border-[var(--border-hairline)]">
                <input
                  type="text"
                  placeholder={language === 'ar' ? 'المؤلف' : 'Auteur'}
                  value={bibAuthor}
                  onChange={(e) => setBibAuthor(e.target.value)}
                  className="h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)]"
                />
                <input
                  type="text"
                  placeholder={language === 'ar' ? 'العنوان' : 'Titre'}
                  value={bibTitle}
                  onChange={(e) => setBibTitle(e.target.value)}
                  required
                  className="h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)]"
                />
                <input
                  type="text"
                  placeholder={language === 'ar' ? 'السنة' : 'Année'}
                  value={bibYear}
                  onChange={(e) => setBibYear(e.target.value)}
                  className="h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)]"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={language === 'ar' ? 'المصدر' : 'Source'}
                    value={bibSource}
                    onChange={(e) => setBibSource(e.target.value)}
                    className="flex-1 min-w-0 h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)]"
                  />
                  <button
                    type="submit"
                    className="px-3 h-9 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium shrink-0"
                  >
                    {UI.add[language]}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Print Configurator & Preview Modal */}
      {printOpen && activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
          role="dialog"
          aria-modal="true"
          aria-label="Configuration d’impression"
        >
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-hairline)]">
              <h2 className="font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
                {language === 'ar' ? 'إعدادات الطباعة والمعاينة' : language === 'en' ? 'Print settings & preview' : 'Paramètres d’impression & aperçu'}
              </h2>
              <button
                type="button"
                onClick={() => setPrintOpen(false)}
                className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                aria-label={UI.close[language]}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-12 p-6">
              <div className="md:col-span-4 space-y-4 text-xs">
                <div>
                  <label className="block font-medium text-[var(--ink-secondary)] mb-1">
                    {language === 'ar' ? 'نطاق الصفحات' : 'Sélection des pages'}
                  </label>
                  <select
                    value={printSettings.pageSelection}
                    onChange={(e) =>
                      setPrintSettings((s) => ({
                        ...s,
                        pageSelection: e.target.value as PrintSettings['pageSelection'],
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  >
                    <option value="all">Tout le document</option>
                    <option value="current">Chapitre actif</option>
                    <option value="custom">Plage personnalisée</option>
                  </select>
                </div>
                {printSettings.pageSelection === 'custom' && (
                  <input
                    type="text"
                    value={printSettings.customRange}
                    onChange={(e) => setPrintSettings((s) => ({ ...s, customRange: e.target.value }))}
                    placeholder="1-3"
                    className="w-full h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  />
                )}
                <div>
                  <label className="block font-medium text-[var(--ink-secondary)] mb-1">Format</label>
                  <select
                    value={printSettings.paperFormat}
                    onChange={(e) =>
                      setPrintSettings((s) => ({
                        ...s,
                        paperFormat: e.target.value as PrintSettings['paperFormat'],
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  >
                    <option value="A4">A4</option>
                    <option value="Letter">Letter</option>
                    <option value="Legal">Legal</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-[var(--ink-secondary)] mb-1">Orientation</label>
                  <select
                    value={printSettings.orientation}
                    onChange={(e) =>
                      setPrintSettings((s) => ({
                        ...s,
                        orientation: e.target.value as PrintSettings['orientation'],
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Paysage</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-[var(--ink-secondary)] mb-1 tabular-nums">
                    Marges : {printSettings.marginMm} mm
                  </label>
                  <input
                    type="range"
                    min={8}
                    max={35}
                    value={printSettings.marginMm}
                    onChange={(e) => setPrintSettings((s) => ({ ...s, marginMm: Number(e.target.value) }))}
                    className="w-full accent-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[var(--ink-secondary)] mb-1 tabular-nums">
                    Corps du texte : {printSettings.fontSizePt} pt
                  </label>
                  <input
                    type="range"
                    min={9}
                    max={16}
                    value={printSettings.fontSizePt}
                    onChange={(e) => setPrintSettings((s) => ({ ...s, fontSizePt: Number(e.target.value) }))}
                    className="w-full accent-[var(--accent)]"
                  />
                </div>
                <p className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {printMetrics.widthMm} × {printMetrics.heightMm} mm · Export Word (.docx) connecté en Partie 2.
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  {UI.print[language]} / PDF
                </button>
              </div>

              <div className="md:col-span-8 bg-[var(--bg-subtle)] p-4 rounded-lg border border-[var(--border-hairline)] overflow-auto max-h-[60vh]">
                <div
                  id="mizan-print-area"
                  style={{
                    padding: `${printMetrics.marginMm}px`,
                    fontSize: `${printMetrics.fontSizePt}pt`,
                  }}
                  className="bg-white text-neutral-900 rounded shadow-sm mx-auto space-y-4 leading-relaxed"
                >
                  <h1 className="font-serif-display text-2xl font-bold border-b border-neutral-300 pb-2">
                    {activeProject.title}
                  </h1>
                  <p className="text-xs text-neutral-500">{activeProject.field} · {activeProject.updatedAt}</p>
                  {(printSettings.pageSelection === 'current' && activeChapter
                    ? [activeChapter]
                    : activeProject.chapters
                  ).map((ch) => (
                    <section key={ch.id} className="space-y-1.5">
                      <h2 className="font-serif-display text-lg font-semibold">{ch.title}</h2>
                      <p className="whitespace-pre-wrap text-neutral-800">{ch.content}</p>
                    </section>
                  ))}
                  {activeProject.bibliography.length > 0 && (
                    <section className="pt-3 border-t border-neutral-300 space-y-1">
                      <h2 className="font-serif-display text-base font-semibold">Bibliographie</h2>
                      {activeProject.bibliography.map((b) => (
                        <p key={b.id} className="text-xs text-neutral-700">
                          {formatAcademicCitation(b)}
                        </p>
                      ))}
                    </section>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
