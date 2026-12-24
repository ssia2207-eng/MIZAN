import React, { useMemo, useState } from 'react';
import { Download, FolderPlus, Trash2 } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { STRUCTURAL_DOCUMENTS } from '../data/seed';
import { UI } from '../i18n/translations';
import { EmptyState, PageHeader, Part2Notice } from '../components/ui';

export const HistoryFavoritesPage: React.FC = () => {
  const {
    language,
    favoriteFolders,
    createFolder,
    deleteFolder,
    toggleFavorite,
    history,
    deleteHistoryItem,
    clearHistory,
    setSelectedDocumentId,
    setPage,
    exportLocalDataJson,
  } = useMizan();

  const [newFolderName, setNewFolderName] = useState('');
  const [historyFilter, setHistoryFilter] = useState('');

  const filteredHistory = useMemo(() => {
    const q = historyFilter.trim().toLowerCase();
    if (!q) return history;
    return history.filter((h) => h.label.toLowerCase().includes(q) || h.type.toLowerCase().includes(q));
  }, [history, historyFilter]);

  const handleAddFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    createFolder(newFolderName);
    setNewFolderName('');
  };

  const handleExportJson = () => {
    const json = exportLocalDataJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mizan_donnees_locales.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'محفوظ محلياً على جهازك' : language === 'en' ? 'Saved locally on this device' : 'Données personnelles locales'}
        title={language === 'ar' ? 'السجل والمفضلة والمجلدات' : language === 'en' ? 'History, Favorites & Folders' : 'Historique, favoris et dossiers'}
        subtitle={
          language === 'ar'
            ? 'نظّم مراجعك في مجلدات شخصية، ابحث في سجلك المحلي، وصدّر بياناتك في أي وقت.'
            : language === 'en'
            ? 'Organize references in personal folders, search local history, delete selected entries, and export your data.'
            : 'Organisez vos favoris par dossiers personnels, recherchez dans votre historique local et exportez vos données.'
        }
        action={
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {language === 'ar' ? 'تصدير بياناتي (JSON)' : language === 'en' ? 'Export local data' : 'Exporter mes données'}
          </button>
        }
      />

      <Part2Notice
        lang={language}
        compact
        message={
          language === 'ar'
            ? 'العزل الآمن بين الحسابات والمزامنة السحابية يُفعّلان في المرحلة الثانية.'
            : 'L’isolation privée par compte authentifié et la synchronisation multi-appareils seront activées en Partie 2.'
        }
      />

      {/* Personal Folders & Favorites */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-primary)]">
            {language === 'ar' ? 'المجلدات الشخصية والمفضلة' : language === 'en' ? 'Personal folders & favorites' : 'Dossiers personnels & favoris'}
          </h2>
          <form onSubmit={handleAddFolder} className="flex items-center gap-2">
            <label htmlFor="new-folder" className="sr-only">
              Nouveau dossier
            </label>
            <input
              id="new-folder"
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder={language === 'ar' ? 'اسم المجلد الجديد...' : 'Nom du dossier...'}
              className="h-9 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-primary)]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium whitespace-nowrap"
            >
              <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
              {UI.add[language]}
            </button>
          </form>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {favoriteFolders.map((folder) => (
            <div
              key={folder.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {folder.name}{' '}
                  <span className="text-[var(--ink-muted)] font-normal tabular-nums">
                    ({folder.documentIds.length})
                  </span>
                </h3>
                {folder.id !== 'fld-general' && (
                  <button
                    type="button"
                    onClick={() => deleteFolder(folder.id)}
                    aria-label={`Supprimer le dossier ${folder.name}`}
                    className="text-xs text-[var(--status-missing)] hover:underline"
                  >
                    {UI.delete[language]}
                  </button>
                )}
              </div>
              {folder.documentIds.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar' ? 'مجلد فارغ.' : 'Aucun document enregistré dans ce dossier.'}
                </p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {folder.documentIds.map((docId) => {
                    const doc = STRUCTURAL_DOCUMENTS.find((d) => d.id === docId);
                    if (!doc) return null;
                    return (
                      <li key={docId} className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDocumentId(docId);
                            setPage('library');
                          }}
                          className="text-start text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent)] truncate"
                        >
                          {doc.title[language]}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(docId)}
                          className="text-[11px] text-[var(--ink-muted)] hover:text-[var(--status-missing)] shrink-0"
                        >
                          {language === 'ar' ? 'إزالة' : 'Retirer'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Searchable History */}
      <section className="border-t border-[var(--border-hairline)] pt-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-primary)]">
            {language === 'ar' ? 'السجل المحلي' : language === 'en' ? 'Local activity history' : 'Historique de consultation'}
          </h2>
          <div className="flex items-center gap-2">
            <input
              type="search"
              value={historyFilter}
              onChange={(e) => setHistoryFilter(e.target.value)}
              placeholder={language === 'ar' ? 'بحث في السجل...' : 'Filtrer l’historique...'}
              className="h-9 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-primary)]"
            />
            {history.length > 0 && (
              <button
                type="button"
                onClick={clearHistory}
                className="h-9 px-3 rounded-md border border-[var(--border-hairline)] text-xs text-[var(--status-missing)] hover:bg-[var(--status-missing-bg)] whitespace-nowrap"
              >
                {language === 'ar' ? 'مسح الكل' : 'Tout effacer'}
              </button>
            )}
          </div>
        </div>

        {filteredHistory.length === 0 ? (
          <EmptyState
            title={language === 'ar' ? 'السجل فارغ حالياً' : 'Aucun élément dans l’historique'}
            description={
              language === 'ar'
                ? 'ستظهر هنا عمليات البحث والوثائق والمصطلحات التي تطّلع عليها.'
                : 'Vos consultations de fiches, recherches, termes du dictionnaire et fichiers locaux apparaîtront ici.'
            }
          />
        ) : (
          <ul className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {filteredHistory.map((item) => (
              <li key={item.id} className="px-4 py-3 flex items-center justify-between gap-4 text-sm">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setPage(item.page)}
                    className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent)] truncate block text-start"
                  >
                    {item.label}
                  </button>
                  <p className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                    {item.type} · {item.timestamp}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteHistoryItem(item.id)}
                  aria-label={`Supprimer ${item.label}`}
                  className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--status-missing)] shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
